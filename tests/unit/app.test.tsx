import { renderToStaticMarkup } from "react-dom/server";
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { setEdition } from "@/app/actions";
import CvPage from "@/app/cv/page";
import RootLayout, { metadata, viewport } from "@/app/layout";
import NotFoundPage from "@/app/not-found";
import HomePage from "@/app/page";
import ProjectPage, {
  generateMetadata,
  generateStaticParams,
} from "@/app/projects/[slug]/page";
import ProjectsPage from "@/app/projects/page";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { getProjects } from "@/lib/content";
import * as content from "@/lib/content";
import { getEdition } from "@/lib/edition-server";
import { EDITION_COOKIE } from "@/lib/editions";
import { proxy } from "@/proxy";
import { bareProject } from "./support/projects";

const jar = vi.hoisted(() => ({
  values: new Map<string, string>(),
  set: vi.fn(),
}));
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) =>
      jar.values.has(name) ? { value: jar.values.get(name) } : undefined,
    set: jar.set,
  }),
}));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}));

beforeEach(() => {
  jar.values.clear();
  jar.set.mockReset();
});

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("the edition cookie", () => {
  it("picks the edition, and falls back to the default", async () => {
    expect(await getEdition()).toBe("two-inks");
    jar.values.set(EDITION_COOKIE, "photocopy");
    expect(await getEdition()).toBe("photocopy");
    jar.values.set(EDITION_COOKIE, "nonsense");
    expect(await getEdition()).toBe("two-inks");
  });

  it("is stored for a year when an edition is chosen", async () => {
    const form = new FormData();
    form.set("edition", "sun-print");
    await setEdition(form);
    expect(jar.set).toHaveBeenCalledWith(
      EDITION_COOKIE,
      "sun-print",
      expect.objectContaining({ path: "/", maxAge: 31536000, sameSite: "lax" }),
    );
  });

  it("is left alone for an edition that does not exist", async () => {
    await setEdition(new FormData());
    expect(jar.set).not.toHaveBeenCalled();
  });
});

describe("pages", () => {
  it("wraps every page in the chosen edition and its switcher", async () => {
    jar.values.set(EDITION_COOKIE, "photocopy");
    const html = renderToStaticMarkup(
      await RootLayout({ children: <p>the page</p> }),
    );
    expect(html).toContain('data-edition="photocopy"');
    expect(html).toContain("<p>the page</p>");
    expect(html).toContain('class="switcher"');
    expect(metadata.title).toMatchObject({ template: "%s · VoxDroid" });
    expect(viewport.themeColor).toBeTruthy();
  });

  it("renders the home, index, CV and 404 pages", async () => {
    const home = renderToStaticMarkup(await HomePage());
    expect(home).toContain('href="/projects/galamay"');
    const index = renderToStaticMarkup(await ProjectsPage());
    expect(index.match(/data-project=/g)).toHaveLength(getProjects().length);
    expect(index).not.toContain(">Android App</option>");
    expect(renderToStaticMarkup(await CvPage())).toContain("Macapallag");
    expect(renderToStaticMarkup(await NotFoundPage())).toContain("<h1");
  });

  it("renders a project with its README, and a private one without", async () => {
    const page = renderToStaticMarkup(await ProjectPage(params("galamay")));
    expect(page).toContain('id="readme"');
    const hidden = getProjects().find((p) => p.private)!;
    const bare = renderToStaticMarkup(await ProjectPage(params(hidden.slug)));
    expect(bare).toContain("This repository is private");
    expect(bare).not.toContain('id="readme"');
  });

  it("answers 404 for a project that does not exist", async () => {
    await expect(ProjectPage(params("nope"))).rejects.toThrow("NOT_FOUND");
    await expect(generateMetadata(params("nope"))).rejects.toThrow("NOT_FOUND");
  });

  it("describes each project to search engines", async () => {
    expect(generateStaticParams()).toContainEqual({ slug: "galamay" });
    const meta = await generateMetadata(params("galamay"));
    expect(meta.title).toBe("Galamay");
    expect(meta.alternates?.canonical).toBe("/projects/galamay");
  });

  it("writes a description for a project that has none", async () => {
    vi.spyOn(content, "getProject").mockReturnValue(bareProject());
    expect((await generateMetadata(params("secret"))).description).toBe(
      "secret, a other by VoxDroid.",
    );
  });
});

describe("robots and sitemap", () => {
  it("lists every page at the public address", () => {
    expect(robots().sitemap).toBe("https://www.voxdroid.me/sitemap.xml");
    const map = sitemap();
    expect(map).toHaveLength(getProjects().length + 3);
    const find = (slug: string) =>
      map.find((e) => e.url.endsWith(`/projects/${slug}`))!;
    expect(find("galamay").priority).toBe(0.7);
    expect(find("tabloom").priority).toBe(0.5);
    const hidden = getProjects().find((p) => p.private)!;
    expect(find(hidden.slug).lastModified).toBeUndefined();
  });
});

describe("the ?edition= link", () => {
  const visit = (path: string) =>
    proxy(new NextRequest(`https://site.example${path}`));

  it("leaves other addresses alone", () => {
    expect(visit("/projects?sort=stars").headers.get("location")).toBeNull();
  });

  it("stores the edition and tidies the address", () => {
    const res = visit("/projects?edition=photocopy&sort=stars");
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe(
      "https://site.example/projects?sort=stars",
    );
    expect(res.cookies.get(EDITION_COOKIE)?.value).toBe("photocopy");
  });

  it("tidies the address without a cookie when the edition is unknown", () => {
    const res = visit("/?edition=nope");
    expect(res.headers.get("location")).toBe("https://site.example/");
    expect(res.cookies.get(EDITION_COOKIE)).toBeUndefined();
  });
});

describe("next.config", () => {
  const load = async () => {
    vi.resetModules();
    return (await import("@/next.config")).default;
  };

  it("builds a standalone server only when asked", async () => {
    expect((await load()).output).toBeUndefined();
    vi.stubEnv("NEXT_OUTPUT", "standalone");
    expect((await load()).output).toBe("standalone");
  });

  it("keeps old addresses working and sends the security headers", async () => {
    const config = await load();
    const redirects = await config.redirects!();
    expect(redirects).toContainEqual(
      expect.objectContaining({ source: "/about", destination: "/#about" }),
    );
    const [all] = await config.headers!();
    expect(all!.headers.map((h) => h.key)).toContain("X-Frame-Options");
  });
});

describe("the site address", () => {
  it("can be overridden, and loses its trailing slash", async () => {
    vi.stubEnv("SITE_URL", "https://preview.example/");
    vi.resetModules();
    expect((await import("@/lib/site-url")).SITE_URL).toBe(
      "https://preview.example",
    );
  });
});
