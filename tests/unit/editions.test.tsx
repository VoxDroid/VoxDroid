// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { editions } from "@/editions";
import { getHomeData, type HomeData } from "@/lib/content";
import { getCvData, type CvData } from "@/lib/content/cv";
import { EDITIONS } from "@/lib/editions";
import { bareProject, project } from "./support/projects";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

const home = getHomeData();
const cv = getCvData();

/** Site text with every optional part missing. */
function sparseSite(): HomeData["site"] {
  return {
    ...home.site,
    about: { ...home.site.about, paragraphs: [] },
    journey: [],
    education: home.site.education.map((e) => ({ ...e, detail: "" })),
    process: [...home.site.process, ...home.site.process].map((p, i) => ({
      ...p,
      title: `${p.title} ${i}`,
    })),
  } as unknown as HomeData["site"];
}

describe.each(EDITIONS)("the %s edition", (name) => {
  const { Home, ProjectsIndex, Detail, NotFound, Cv, Shell } = editions[name];

  it("puts every selected project on the home page, linked to its page", () => {
    const { container } = render(<Home data={home} />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const p of home.featured)
      expect(
        container.querySelector(`a[href="/projects/${p.slug}"]`),
        p.slug,
      ).not.toBeNull();
    for (const s of home.site.services)
      expect(container.textContent).toContain(s.title);
    expect(container.textContent).not.toMatch(/undefined|NaN|\[object/);
  });

  it("renders the home page when optional facts are missing", () => {
    const featured = [
      bareProject({ slug: "lead", name: "lead", featured: 1 }),
      project({ slug: "none", name: "none", stars: 0, featured: 2 }),
      bareProject({ slug: "third", name: "third", featured: 3 }),
      project({ slug: "starry", name: "starry", stars: 0, featured: 4 }),
    ];
    const { container } = render(
      <Home
        data={{ ...home, site: sparseSite(), featured, projects: featured }}
      />,
    );
    expect(container.textContent).toContain(home.site.about.lead);
    expect(container.textContent).not.toMatch(/NaN|\[object|· null/);
    expect(container.textContent).not.toMatch(/stars!! the big one/);
  });

  it("renders the home page with nothing selected", () => {
    const { container } = render(
      <Home data={{ ...home, featured: [], projects: [] }} />,
    );
    expect(container.querySelectorAll('a[href^="/projects/"]')).toHaveLength(0);
  });

  it("lists every project it is given in the index", () => {
    const { container } = render(
      <ProjectsIndex
        projects={[project(), bareProject()]}
        categories={["Desktop App", "Other"]}
      />,
    );
    expect(screen.getByRole("heading", { level: 1 })).toBeTruthy();
    const cards = [...container.querySelectorAll("[data-project]")];
    expect(cards.map((c) => c.getAttribute("data-project"))).toEqual([
      "sample-app",
      "secret",
    ]);
    expect(cards[0]!.textContent).toContain("1,200");
    expect(cards[0]!.textContent).toContain("Rust");
    expect(cards[1]!.textContent).not.toContain("★\u00a0");
  });

  it("shows a public project's facts, write-up, screenshots and README", () => {
    const shot = home.projects.find((p) => p.screenshots.length)!
      .screenshots[0]!;
    const { container } = render(
      <Detail
        project={project({ screenshots: [shot] })}
        readme={"# Hello\n\nFrom the README."}
      />,
    );
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "SampleApp",
    );
    for (const link of [
      /Source on GitHub/,
      /Live demo/,
      /Website/,
      /All releases/,
      /First release/,
      /Fix the thing/,
      /def5678/,
    ])
      expect(screen.getByRole("link", { name: link })).toBeTruthy();
    expect(screen.getByAltText("SampleApp, screenshot 1 of 1")).toBeTruthy();
    expect(screen.getByRole("img", { name: /Rust 99.8%/ })).toBeTruthy();
    expect(container.textContent).toContain("From the README.");
    expect(container.textContent).toContain("Some words about it.");
  });

  it("says a private project is private and shows nothing from GitHub", () => {
    const { container } = render(
      <Detail project={bareProject()} readme="# Never shown" />,
    );
    expect(container.textContent).toContain("This repository is private");
    expect(container.textContent).not.toContain("Never shown");
    expect(screen.queryByRole("link", { name: /GitHub/ })).toBeNull();
  });

  it("has a 404 page that leads back to the site", () => {
    const { container } = render(<NotFound />);
    expect(screen.getByRole("heading", { level: 1 })).toBeTruthy();
    expect(
      container.querySelector('a[href="/"], a[href="/projects"]'),
    ).not.toBeNull();
  });

  it("frames the page with a named navigation and the page content", () => {
    render(
      <Shell>
        <p>page content</p>
      </Shell>,
    );
    const nav = screen.getByRole("navigation");
    expect(nav.getAttribute("aria-label")).toBeTruthy();
    expect(within(nav).getAllByRole("link").length).toBeGreaterThan(4);
    expect(screen.getByText("page content")).toBeTruthy();
  });

  it("prints the CV with its projects and verifiable certificates", () => {
    const { container } = render(<Cv data={cv} />);
    expect(
      screen
        .getByRole("heading", { level: 1 })
        .textContent!.replace(/\s/g, " "),
    ).toContain("Macapallag");
    for (const p of cv.projects)
      expect(container.textContent).toContain(p.name);
    for (const c of cv.site.certifications)
      expect(container.querySelector(`a[href="${c.href}"]`)).not.toBeNull();
  });

  it("prints a CV with work experience, and plain text where there is no link", () => {
    const { container } = render(
      <Cv
        data={
          {
            ...cv,
            cv: {
              ...cv.cv,
              experience: [
                {
                  role: "Engineer",
                  org: "Workshop",
                  period: "2025 – 2026",
                  points: ["Built things"],
                },
              ],
            },
            projects: [bareProject()],
            site: {
              ...cv.site,
              education: cv.site.education.map((e) => ({ ...e, detail: "" })),
              certifications: [
                { name: "Paper", issuer: "Desk", date: "May 2026", id: "1" },
              ],
            },
          } as unknown as CvData
        }
      />,
    );
    expect(container.textContent).toContain("Built things");
    expect(container.textContent).toContain("Workshop");
    expect(screen.queryByRole("link", { name: "Paper" })).toBeNull();
    expect(screen.queryByRole("link", { name: "secret" })).toBeNull();
  });
});
