// @vitest-environment jsdom
import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { setEdition } from "@/app/actions";
import { EditionSwitcher } from "@/components/EditionSwitcher";
import { InkMask } from "@/components/InkMask";
import { Markdown } from "@/components/Markdown";
import { PrintButton } from "@/components/PrintButton";
import { ProjectDetail } from "@/components/ProjectDetail";
import { ProjectFilters } from "@/components/ProjectFilters";
import { ReadmeImage } from "@/components/ReadmeImage";
import { SoftName } from "@/components/SoftName";
import { filterItem } from "@/lib/filter-attributes";
import type { DetailClasses } from "@/components/ProjectDetail";
import { bareProject, project } from "./support/projects";

const nav = vi.hoisted(() => ({ pathname: "/", query: "" }));
vi.mock("next/navigation", () => ({
  usePathname: () => nav.pathname,
  useSearchParams: () => new URLSearchParams(nav.query),
}));
vi.mock("@/app/actions", () => ({ setEdition: vi.fn(async () => {}) }));

beforeEach(() => {
  nav.pathname = "/";
  nav.query = "";
  window.history.replaceState(null, "", "/projects");
  vi.mocked(setEdition).mockReset().mockResolvedValue(undefined);
});

describe("InkMask", () => {
  it("is decoration without a label, and an image with one", () => {
    const { container, rerender } = render(<InkMask src="/a.svg" ink="red" />);
    const ink = container.querySelector("span")!;
    expect(ink.getAttribute("aria-hidden")).toBe("true");
    expect(ink.getAttribute("role")).toBeNull();
    rerender(<InkMask src="/a.svg" ink="red" label="A paw" />);
    expect(screen.getByRole("img", { name: "A paw" })).toBeTruthy();
  });
});

describe("SoftName", () => {
  it("offers a line break between words and keeps the text whole", () => {
    const { container } = render(<SoftName name="KemonoDownloader" />);
    expect(container.querySelectorAll("wbr")).toHaveLength(1);
    expect(container.textContent).toBe("KemonoDownloader");
  });
});

describe("PrintButton", () => {
  it("opens the print dialog", () => {
    const print = vi.fn();
    vi.stubGlobal("print", print);
    render(<PrintButton>Save as PDF</PrintButton>);
    fireEvent.click(screen.getByRole("button", { name: "Save as PDF" }));
    expect(print).toHaveBeenCalledOnce();
  });
});

describe("ReadmeImage", () => {
  it("shows the description when the image fails", () => {
    render(<ReadmeImage src="https://x.example/a.png" alt="Build passing" />);
    fireEvent.error(screen.getByRole("img"));
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByText("Build passing")).toBeTruthy();
  });

  it("shows nothing when a failed image has no description", () => {
    const { container } = render(
      <ReadmeImage src="https://x.example/a.png" alt="" />,
    );
    fireEvent.error(container.querySelector("img")!);
    expect(container.innerHTML).toBe("");
  });

  it("notices an image that failed before the page was interactive", () => {
    vi.spyOn(HTMLImageElement.prototype, "complete", "get").mockReturnValue(
      true,
    );
    vi.spyOn(HTMLImageElement.prototype, "naturalWidth", "get").mockReturnValue(
      0,
    );
    render(<ReadmeImage src="https://x.example/a.png" alt="Early failure" />);
    expect(screen.getByText("Early failure")).toBeTruthy();
  });

  it("keeps an image that is still loading", () => {
    vi.spyOn(HTMLImageElement.prototype, "complete", "get").mockReturnValue(
      false,
    );
    render(<ReadmeImage src="https://x.example/a.png" alt="Loading" />);
    expect(screen.getByRole("img", { name: "Loading" })).toBeTruthy();
  });
});

describe("Markdown", () => {
  const repo = {
    repo: "Owner/App",
    branch: "main",
    readmePath: "Owner/App/README.md",
  };

  it("starts headings two levels down, stopping at h6", () => {
    const { container } = render(
      <Markdown>{"# One\n\n## Two\n\n### Three\n\n###### Six"}</Markdown>,
    );
    expect(container.querySelector("h1, h2")).toBeNull();
    expect(container.querySelector("h3")!.textContent).toBe("One");
    expect(container.querySelectorAll("h6")).toHaveLength(1);
    expect(container.querySelector("h5")!.textContent).toBe("Three");
  });

  it("points relative README links and images at GitHub", () => {
    render(
      <Markdown repo={repo}>
        {"[Guide](docs/guide.md) ![Shot](img/a.png) [Top](#top)"}
      </Markdown>,
    );
    const guide = screen.getByRole("link", { name: /^Guide/ });
    expect(guide.getAttribute("href")).toBe(
      "https://github.com/Owner/App/blob/main/docs/guide.md",
    );
    expect(guide.getAttribute("target")).toBe("_blank");
    expect(screen.getByRole("img").getAttribute("src")).toBe(
      "https://raw.githubusercontent.com/Owner/App/main/img/a.png",
    );
    expect(
      screen.getByRole("link", { name: "Top" }).getAttribute("target"),
    ).toBeNull();
  });

  it("drops unsafe and unresolvable addresses in a write-up", () => {
    const { container } = render(
      <Markdown>
        {
          "[safe](/projects) [mail](mailto:a@b.example) [bad](javascript:alert(1)) [rel](docs/x.md)\n\n<script>alert(1)</script><img alt='no source'><a>anchor</a>"
        }
      </Markdown>,
    );
    expect(
      screen.getByRole("link", { name: "safe" }).getAttribute("href"),
    ).toBe("/projects");
    expect(container.innerHTML).not.toMatch(/javascript:|<script|<img/);
    expect(container.textContent).toContain("anchor");
  });

  it("gives an image without a description an empty one", () => {
    const { container } = render(
      <Markdown>{'<img src="https://x.example/a.png">'}</Markdown>,
    );
    expect(container.querySelector("img")!.getAttribute("alt")).toBe("");
  });

  it("leads links to a README's own headings, never to a section of the page", () => {
    const { container } = render(
      <>
        <h2 id="releases">Releases</h2>
        <Markdown repo={repo}>
          {
            '[to releases](#releases) [to usage](#usage) [to café](#caf%C3%A9) [to raw](#raw) [nowhere](#gone) [odd](#100%)\n\n## Releases\n\n## Usage <a name="usage"></a>\n\n## Café\n\n<h2 id="raw">Raw</h2>'
          }
        </Markdown>
      </>,
    );
    const target = (name: string) => {
      const id = decodeURIComponent(
        screen.getByRole("link", { name }).getAttribute("href")!.slice(1),
      );
      const found = container.querySelectorAll(`[id="${id}"], [name="${id}"]`);
      expect(found.length).toBeLessThanOrEqual(1);
      return found[0]?.closest("h4")?.textContent?.trim();
    };
    expect(target("to releases")).toBe("Releases");
    expect(target("to usage")).toBe("Usage");
    expect(target("to café")).toBe("Café");
    expect(target("to raw")).toBe("Raw");
    expect(target("nowhere")).toBeUndefined();
    expect(target("odd")).toBeUndefined();
    const ids = [...container.querySelectorAll("[id]")].map((el) => el.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("shows the light version of a picture, from the repository", () => {
    const picture =
      '<picture><source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="d.png"><source media="(prefers-color-scheme: dark)" srcset="dark.png"><source media="(min-width: 600px)" srcset="wide.png 1x, wide@2x.png 2x, javascript:x 3x"><source srcset="data:x"><source media="print"><img src="light.png" alt="Shot"></picture>';
    const raw = "https://raw.githubusercontent.com/Owner/App/main";
    const { container, unmount } = render(
      <Markdown repo={repo}>{picture}</Markdown>,
    );
    const sources = () =>
      [...container.ownerDocument.querySelectorAll("source")].map((el) =>
        el.getAttribute("srcset"),
      );
    expect(sources()).toEqual([`${raw}/wide.png 1x, ${raw}/wide%402x.png 2x`]);
    expect(screen.getByRole("img").getAttribute("src")).toBe(
      `${raw}/light.png`,
    );
    unmount();
    render(
      <Markdown>
        {
          '<picture><source srcset="/a.webp"><img src="/a.png" alt=""></picture>'
        }
      </Markdown>,
    );
    expect(sources()).toEqual(["/a.webp"]);
    expect(container).toBeTruthy();
  });

  it("says which links open in a new tab, and refuses addresses with no scheme", () => {
    render(
      <Markdown>
        {"[out](https://x.example) [in](/cv) [sly](//evil.example)"}
      </Markdown>,
    );
    expect(
      screen.getByRole("link", { name: /^out ?\(opens in a new tab\)$/ }),
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: "in" })).toBeTruthy();
    expect(screen.getByText("sly").getAttribute("href")).toBe("");
  });

  it("lets the keyboard reach code and tables that scroll", () => {
    const { container } = render(
      <Markdown>
        {"```\ncode\n```\n\n| a | b |\n| - | - |\n| 1 | 2 |"}
      </Markdown>,
    );
    expect(container.querySelector("pre")!.tabIndex).toBe(0);
    expect(container.querySelector("table")!.tabIndex).toBe(0);
  });
});

describe("ProjectDetail", () => {
  const labels = {
    back: "Back",
    kicker: "Kicker",
    facts: "Facts",
    languages: "Languages",
    writeup: "Write-up",
    shots: "Screenshots",
    readme: "README",
    releases: "Releases",
    commits: "Commits",
  };
  const show = (p: ReturnType<typeof project>, palette?: string[]) =>
    render(
      <ProjectDetail
        project={p}
        readme="# Hi"
        labels={labels}
        art={null}
        classes={{} as DetailClasses}
        palette={palette}
      />,
    );

  it("uses GitHub's language colours unless the edition brings its own", () => {
    const { container, unmount } = show(project());
    const first = () =>
      container.ownerDocument.querySelector<HTMLElement>('[role="img"] > span')!
        .style.background;
    expect(first()).toBe("rgb(222, 165, 132)");
    unmount();
    show(project(), ["rgb(1, 2, 3)"]);
    expect(first()).toBe("rgb(1, 2, 3)");
  });

  it("leaves out a website that is only the repository or the demo again", () => {
    const url = "https://github.com/Owner/SampleApp";
    const { unmount } = show(project({ homepage: `${url}/` }));
    expect(screen.queryByRole("link", { name: /Website/ })).toBeNull();
    unmount();
    show(project({ homepage: "https://demo.example/" }));
    expect(screen.queryByRole("link", { name: /Website/ })).toBeNull();
  });

  it("leaves out a README it cannot place in a repository", () => {
    const { unmount } = show(project({ readmePath: null }));
    expect(screen.queryByRole("heading", { name: "README" })).toBeNull();
    unmount();
    show(project({ defaultBranch: null }));
    expect(screen.queryByRole("heading", { name: "README" })).toBeNull();
  });
});

describe("ProjectFilters", () => {
  const items = [
    project(),
    project({ slug: "tool", name: "Tool", category: "CLI Tool", stars: 5000 }),
    bareProject(),
  ].map(filterItem);
  const classes = {
    bar: "bar",
    field: "field",
    label: "label",
    control: "control",
    count: "count",
    reset: "reset",
    empty: "empty",
  };
  const show = (listId = "list") =>
    render(
      <>
        <ProjectFilters
          listId={listId}
          categories={["CLI Tool", "Desktop App"]}
          items={items}
          classes={classes}
        />
        <ul id="list">
          {items.map((i) => (
            <li key={i.slug} data-project={i.slug} />
          ))}
          <li data-project="" />
        </ul>
      </>,
    );
  const visible = () =>
    [...document.querySelectorAll<HTMLElement>("[data-project]")]
      .filter((el) => !el.hidden)
      .sort((a, b) => Number(a.style.order) - Number(b.style.order))
      .map((el) => el.dataset.project);

  it("starts from the address, so a filtered view can be shared", () => {
    nav.query = "category=CLI+Tool";
    show();
    expect(visible()).toEqual(["tool"]);
    expect(screen.getByRole("status").textContent).toBe("1 project");
    expect(window.location.search).toBe("?category=CLI+Tool");
  });

  it("filters, sorts and resets", () => {
    show();
    expect(visible()).toEqual(["sample-app", "tool", "secret"]);
    const reset = screen.getByRole<HTMLButtonElement>("button", {
      name: "Reset",
    });
    expect(reset.disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Sort"), {
      target: { value: "stars" },
    });
    expect(visible()).toEqual(["tool", "sample-app", "secret"]);
    fireEvent.change(screen.getByLabelText("Status"), {
      target: { value: "private" },
    });
    expect(visible()).toEqual(["secret"]);
    fireEvent.change(screen.getByLabelText("Type"), {
      target: { value: "CLI Tool" },
    });
    expect(screen.getByText("Nothing matches those filters.")).toBeTruthy();
    fireEvent.click(reset);
    expect(visible()).toHaveLength(3);
    expect(window.location.search).toBe("");
  });

  it("searches as you type, and Enter does not reload the page", () => {
    show();
    fireEvent.change(screen.getByLabelText("Search"), {
      target: { value: "SAMPLE" },
    });
    expect(visible()).toEqual(["sample-app"]);
    expect(fireEvent.submit(screen.getByRole("search"))).toBe(false);
  });

  it("does not fail when the list is not on the page", () => {
    show("missing");
    expect(screen.getByRole("status").textContent).toBe("3 projects");
  });
});

describe("EditionSwitcher", () => {
  const press = async (name: RegExp) => {
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name }));
    });
  };
  const bar = (container: HTMLElement) =>
    container.querySelector<HTMLElement>(".switcher")!;
  /** A View Transitions API that runs the update at once. */
  const transitions = (outcome: "finish" | "skip" = "finish") => {
    const settle = () =>
      outcome === "finish"
        ? Promise.resolve()
        : Promise.reject(new Error("skipped"));
    const start = vi.fn((update: () => Promise<void>) => {
      void update();
      return { ready: settle(), finished: settle() };
    });
    Object.assign(document, { startViewTransition: start });
    return start;
  };
  const motion = (reduce: boolean) =>
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: reduce })),
    );
  const fonts = (ready: Promise<unknown>) =>
    Object.defineProperty(document, "fonts", {
      configurable: true,
      value: { ready },
    });

  beforeEach(() => {
    motion(false);
    fonts(Promise.resolve());
    delete (document as { startViewTransition?: unknown }).startViewTransition;
    delete document.documentElement.dataset.switching;
  });

  it("marks the current edition as pressed", () => {
    render(<EditionSwitcher current="photocopy" />);
    expect(
      screen
        .getByRole("button", { name: /Photocopy/ })
        .getAttribute("aria-pressed"),
    ).toBe("true");
  });

  it("switches inside a view transition and announces the new edition", async () => {
    const start = transitions();
    const { rerender } = render(<EditionSwitcher current="two-inks" />);
    await press(/Sun Print/);
    expect(start).toHaveBeenCalledOnce();
    expect(vi.mocked(setEdition).mock.calls[0]![0].get("edition")).toBe(
      "sun-print",
    );
    await act(async () => rerender(<EditionSwitcher current="sun-print" />));
    expect(screen.getByRole("status").textContent).toBe(
      "Now showing the Sun Print edition.",
    );
    expect(document.documentElement.dataset.switching).toBeUndefined();
  });

  it("still switches when the browser skips the transition", async () => {
    transitions("skip");
    render(<EditionSwitcher current="two-inks" />);
    await press(/Photocopy/);
    expect(setEdition).toHaveBeenCalledOnce();
    expect(document.documentElement.dataset.switching).toBeUndefined();
  });

  it("switches without animation when there are no transitions or less motion is wanted", async () => {
    render(<EditionSwitcher current="two-inks" />);
    await press(/Photocopy/);
    expect(setEdition).toHaveBeenCalledOnce();
  });

  it("respects reduced motion", async () => {
    const start = transitions();
    motion(true);
    render(<EditionSwitcher current="two-inks" />);
    await press(/Photocopy/);
    expect(start).not.toHaveBeenCalled();
    expect(setEdition).toHaveBeenCalledOnce();
  });

  it("ignores the current edition, and a second press while switching", async () => {
    render(<EditionSwitcher current="two-inks" />);
    await press(/Two Inks/);
    expect(setEdition).not.toHaveBeenCalled();
    await press(/Photocopy/);
    await press(/Sun Print/);
    expect(setEdition).toHaveBeenCalledOnce();
  });

  it("never holds the page when the server is slow, and announces the late switch", async () => {
    vi.useFakeTimers();
    try {
      vi.mocked(setEdition).mockReturnValue(new Promise(() => {}));
      const { rerender } = render(<EditionSwitcher current="two-inks" />);
      await press(/Photocopy/);
      const button = screen.getByRole("button", { name: /Photocopy/ });
      expect(button.getAttribute("aria-busy")).toBe("true");
      await act(async () => vi.advanceTimersByTime(4000));
      expect(button.getAttribute("aria-busy")).toBe("false");
      await act(async () => rerender(<EditionSwitcher current="photocopy" />));
      expect(screen.getByRole("status").textContent).toContain("Photocopy");
    } finally {
      vi.useRealTimers();
    }
  });

  it.each([
    ["fail to load", () => Promise.reject(new Error("no font"))],
    ["never finish loading", () => new Promise(() => {})],
  ])("announces the edition even when its fonts %s", async (_, ready) => {
    vi.useFakeTimers();
    try {
      const { rerender } = render(<EditionSwitcher current="two-inks" />);
      await press(/Photocopy/);
      fonts(ready());
      await act(async () => rerender(<EditionSwitcher current="photocopy" />));
      await act(async () => vi.advanceTimersByTimeAsync(2500));
      expect(screen.getByRole("status").textContent).toContain("Photocopy");
    } finally {
      vi.useRealTimers();
    }
  });

  it("tucks away while scrolling down, and returns for scrolling up, the ends and a new page", () => {
    let now = 0;
    vi.spyOn(performance, "now").mockImplementation(() => now);
    vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(
      5000,
    );
    const { container, rerender, unmount } = render(
      <EditionSwitcher current="two-inks" />,
    );
    const tucked = () => bar(container).hasAttribute("data-tucked");
    const scroll = (y: number) =>
      act(() => {
        vi.stubGlobal("scrollY", y);
        fireEvent.scroll(window);
      });
    scroll(600); // the jump that comes with opening a page
    expect(tucked()).toBe(false);
    now = 1000;
    scroll(900);
    expect(tucked()).toBe(true);
    scroll(896); // a wobble changes nothing
    expect(tucked()).toBe(true);
    scroll(700);
    expect(tucked()).toBe(false);
    scroll(1200);
    expect(tucked()).toBe(true);
    scroll(4900); // the end of the page
    expect(tucked()).toBe(false);
    scroll(20);
    expect(tucked()).toBe(false);
    scroll(1200);
    expect(tucked()).toBe(true);
    nav.pathname = "/projects";
    rerender(<EditionSwitcher current="two-inks" />);
    expect(tucked()).toBe(false);
    unmount();
  });
});
