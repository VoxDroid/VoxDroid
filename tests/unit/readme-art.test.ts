import fs from "node:fs";
import type { ChildProcess } from "node:child_process";
import { afterEach, describe, expect, it, vi } from "vitest";
import { stubCanvas } from "./support/canvas";
import { captureConsole, sandbox } from "./support/sandbox";

const spawned = vi.hoisted(() => ({
  kill: vi.fn(),
  visit: (async () => {}) as (origin: string) => Promise<void>,
  args: [] as unknown[],
}));
vi.mock("node:child_process", () => ({
  spawn: (...args: unknown[]) => {
    spawned.args = args;
    const url = (args[1] as string[]).at(-1)!;
    void spawned.visit(new URL(url).origin);
    return { kill: spawned.kill } as unknown as ChildProcess;
  },
}));

type Theme = "light" | "dark";
type Drawing = {
  heroSVG: (...args: unknown[]) => string;
  headSVG: (label: string, theme: Theme) => string;
};
type Tools = {
  Vox: Drawing & { skylineSVG: (weeks: number[][], tower?: number) => string };
  Signal: Drawing;
  Poster: Drawing & {
    lineupSVG: (tiers: string[][], theme: Theme) => string;
    glyphs: (
      chars: string,
      size: number,
    ) => { top: number; glyphs: Record<string, { w: number; d: string }> };
  };
};
const tools = globalThis as unknown as Tools;
/** The drawing tools are plain browser scripts: loading one puts it on the global object. */
const script = (name: string) => import(`../../scripts/readme/${name}.js`);

afterEach(() => {
  for (const name of ["Vox", "Signal", "Poster"])
    delete (globalThis as Record<string, unknown>)[name];
});

/** What is wrong with an SVG, if anything: broken numbers are the usual fault. */
const faults = (svg: string) =>
  svg.match(/NaN|undefined|Infinity|\[object/g) ?? [];

describe("the voxel drawings", () => {
  const load = async () => {
    vi.resetModules();
    await script("vox");
    return tools.Vox;
  };

  it("draws the same hero and headings that are in the repository", async () => {
    const Vox = await load();
    for (const theme of ["light", "dark"] as const) {
      const saved = (name: string) =>
        fs
          .readFileSync(`readme/voxel/${name}.${theme}.svg`, "utf8")
          .replace(/\r\n/g, "\n");
      expect(Vox.heroSVG(theme) === saved("hero")).toBe(true);
      expect(Vox.headSVG("ABOUT", theme)).toBe(saved("h-about"));
    }
  });

  it("gives the busiest day of the skyline the tallest tower", async () => {
    vi.stubGlobal("window", globalThis); // as in the browser
    const Vox = await load();
    const svg = Vox.skylineSVG([[0, 1, 2, 3, 4], [4]], 4);
    expect(svg).toContain("The busiest day had 4.");
    expect(faults(svg)).toEqual([]);
    expect(Vox.skylineSVG([[0]], 4).length).toBeLessThan(svg.length);
  });
});

describe("the traced drawings", () => {
  const load = async (ink: Parameters<typeof stubCanvas>[0]) => {
    stubCanvas(ink);
    vi.resetModules();
    await script("poster");
    await script("signal");
    return tools;
  };
  const inside = (x: number, y: number, a: number, b: number) =>
    x >= a && x < b && y >= a && y < b;

  it("traces a letter's outline, holes included", async () => {
    // a solid square with a square hole, 4.5 device pixels to the unit at this size
    const { Poster } = await load((x, y) =>
      inside(x, y, 60, 160) && !inside(x, y, 90, 130) ? 1 : 0,
    );
    const { glyphs, top } = Poster.glyphs("0", 200);
    const contours = glyphs["0"]!.d.split("Z").filter(Boolean);
    expect(contours).toHaveLength(2);
    const xs = (d: string) =>
      d
        .slice(1)
        .split("L")
        .map((p) => Number(p.split(" ")[0]));
    const width = (d: string) => Math.max(...xs(d)) - Math.min(...xs(d));
    expect(width(contours[0]!)).toBeCloseTo(100 / 4.5, 1);
    expect(width(contours[1]!)).toBeCloseTo(40 / 4.5, 1);
    expect(xs(contours[0]!).length).toBeLessThanOrEqual(10); // simplified to its corners
    expect(top).toBeGreaterThan(200);
  });

  it("keeps touching strokes joined or apart by how much ink is between them", async () => {
    // two pixels touching at a corner, in both directions, over light and heavy ink
    const pair = (heavy: boolean, flip: boolean) =>
      (async () => {
        const { Poster } = await load((x, y) => {
          const [i, j] = [x - 50, y - 50];
          if (i < 0 || j < 0 || i > 1 || j > 1) return 0;
          const on = flip ? i === j : i !== j;
          return on ? (heavy ? 1 : 0.6) : heavy ? 0.4 : 0;
        });
        return Poster.glyphs("1", 200).glyphs["1"]!.d.split("Z").length - 1;
      })();
    expect(await pair(true, false)).toBe(1);
    expect(await pair(true, true)).toBe(1);
    expect(await pair(false, false)).toBe(2);
    expect(await pair(false, true)).toBe(2);
  });

  it("ignores ink cut off by the edge, and draws nothing for a blank", async () => {
    const { Poster } = await load((x, y, text) =>
      text === "a" && x === 0 && y === 0 ? 1 : 0,
    );
    const { glyphs, top } = Poster.glyphs("a ", 200);
    expect(glyphs["a"]!.d).toBe("");
    expect(glyphs[" "]).toEqual({ w: 50, d: "" });
    expect(top).toBe(0);
  });

  it("draws the poster hero, headings and line-up in both themes", async () => {
    const { Poster } = await load((x, y) => (inside(x, y, 60, 160) ? 1 : 0));
    for (const theme of ["light", "dark"] as const) {
      const hero = Poster.heroSVG({}, theme);
      expect(hero).toContain("halftone of the avatar");
      expect(hero.match(/stroke-width="[\d.]+" d="M/g)!.length).toBeGreaterThan(
        5,
      );
      const head = Poster.headSVG("STACK", theme);
      expect(head).toContain('aria-label="STACK"');
      const lineup = Poster.lineupSVG([["GALAMAY"], ["IZEL", "KRNR"]], theme);
      expect(lineup).toContain(
        'aria-label="Featured projects: GALAMAY, IZEL, KRNR"',
      );
      // three names, and one slash between the two that share a line
      expect(lineup.match(/<path /g)).toHaveLength(4);
      for (const svg of [hero, head, lineup]) expect(faults(svg)).toEqual([]);
    }
  });

  it("lifts the voice traces where they cross the letters", async () => {
    const { Signal } = await load((x, y) =>
      // the edge, one letter, and a hairline a single sample wide
      x < 40 ||
      (y > 120 && y < 260 && ((x > 300 && x < 500) || (x > 599 && x < 602)))
        ? 1
        : 0,
    );
    const strokes = (svg: string) =>
      [...svg.matchAll(/ d="([^"]*)"/g)].map((m) => m[1]!);
    for (const theme of ["light", "dark"] as const) {
      const svg = Signal.heroSVG(theme);
      expect(faults(svg)).toEqual([]);
      const [cool, warm] = strokes(svg);
      expect(cool!.length).toBeGreaterThan(1000);
      const xs = [...warm!.matchAll(/[ML](\d+) /g)].map((m) => Number(m[1]));
      expect(
        xs.every(
          (x) => x <= 45 || (x >= 295 && x <= 505) || (x >= 595 && x <= 605),
        ),
      ).toBe(true);
      expect(Signal.headSVG("WORK", theme)).toContain('aria-label="WORK"');
    }
    const flat = await load(() => 0);
    const quiet = flat.Signal.heroSVG("light", { text: "X", font: "serif" });
    expect(strokes(quiet)[1]).toBe("");
  });

  it("also loads outside a browser page", async () => {
    stubCanvas(() => 0);
    vi.stubGlobal("window", undefined);
    vi.resetModules();
    await script("signal");
    expect(tools.Signal.headSVG("WORK", "light")).toContain("WORK");
  });
});

describe("build-art", () => {
  async function build(visit: (origin: string) => Promise<void>) {
    const box = sandbox({
      "scripts/readme/studio.html": "<title>studio</title>",
      "data.bin": "?",
      "browser.exe": "",
    });
    spawned.kill.mockReset();
    spawned.visit = visit;
    vi.stubEnv("CHROME", box.at("browser.exe"));
    const out = captureConsole();
    const exit = new Promise<number>((done) => {
      vi.spyOn(process, "exit").mockImplementation(((code: number) =>
        done(code)) as never);
    });
    await box.run("scripts/readme/build-art.mjs");
    return { box, code: await exit, out: out.text() };
  }
  const post = (url: string, body = "") => fetch(url, { method: "POST", body });

  it("serves the studio to the browser and saves what it draws", async () => {
    const seen: [string, number, string | null][] = [];
    const { box, code, out } = await build(async (origin) => {
      for (const p of [
        "/scripts/readme/studio.html",
        "/data.bin",
        "/scripts",
        "/nope.js",
        "/..%2f..%2fetc%2fpasswd",
      ]) {
        const res = await fetch(origin + p);
        await res.text();
        seen.push([p, res.status, res.headers.get("content-type")]);
      }
      await post(`${origin}/save?file=poster/hero.light.svg`, "<svg/>");
      await post(`${origin}/save?file=../escape.svg`, "no");
      await post(`${origin}/save?file=poster/run.js`, "no");
      await post(`${origin}/save`, "no");
      await post(`${origin}/other`);
      await post(`${origin}/done?count=1`);
    });
    expect(seen).toEqual([
      ["/scripts/readme/studio.html", 200, "text/html"],
      ["/data.bin", 200, "application/octet-stream"],
      ["/scripts", 404, null],
      ["/nope.js", 404, null],
      ["/..%2f..%2fetc%2fpasswd", 404, null],
    ]);
    expect([code, out]).toEqual([0, "Wrote 1 files to readme/"]);
    expect(box.read("readme/poster/hero.light.svg")).toBe("<svg/>");
    expect(box.exists("escape.svg")).toBe(false);
    expect(box.exists("readme/poster/run.js")).toBe(false);
    expect(spawned.kill).toHaveBeenCalledOnce();
    const profile = (spawned.args[1] as string[])
      .find((a) => a.startsWith("--user-data-dir="))!
      .split("=")[1]!;
    expect(fs.existsSync(profile)).toBe(false);
  });

  it("reports a drawing error, even when the profile cannot be removed", async () => {
    const { code, out } = await build(async (origin) => {
      vi.spyOn(fs, "rmSync").mockImplementationOnce(() => {
        throw new Error("busy");
      });
      await post(`${origin}/done?error=Anton+did+not+load`);
    });
    expect([code, out]).toEqual([1, "Failed: Anton did not load"]);
  });

  it("gives up on a browser that never answers", async () => {
    const later = setTimeout;
    vi.useFakeTimers({ toFake: ["setTimeout"] });
    try {
      const { code, out } = await build(async () => {
        later(() => vi.advanceTimersByTime(91000), 20);
      });
      expect([code, out]).toEqual([
        1,
        "Timed out after 90s with 0 files written.",
      ]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("says how to help when there is no browser", async () => {
    const box = sandbox();
    vi.stubEnv("CHROME", "");
    vi.spyOn(fs, "existsSync").mockReturnValue(false);
    await expect(box.run("scripts/readme/build-art.mjs")).rejects.toThrow(
      "No Chrome found",
    );
  });
});
