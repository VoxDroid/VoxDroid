import fs from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { captureConsole, json, sandbox } from "./support/sandbox";

const SCRIPT = "scripts/readme/charts.mjs";
const DIGITS = fs.readFileSync("readme/poster/digits.json", "utf8");
const streak = (current: unknown, longest: unknown) =>
  JSON.stringify({ contributions: { current, longest } });
const badge = (n: string) =>
  new Response(`<svg><text>Profile views</text><text> ${n} </text></svg>`);

const week = (count: number) => ({
  contributionDays: Array.from({ length: 7 }, (_, weekday) => ({
    weekday,
    contributionCount: weekday === 0 ? 0 : count,
  })),
});
const user = (
  weeks = Array.from({ length: 53 }, (_, i) => week(i)),
  languages: [string, number][] = [
    ["Rust", 600],
    ["TypeScript", 300],
    ["C", 60],
    ["Shell", 30],
    ["CSS", 5],
    ["HTML", 5],
  ],
) => ({
  contributionsCollection: { contributionCalendar: { weeks } },
  repositories: {
    nodes: languages.map(([name, size]) => ({
      languages: { edges: [{ size, node: { name } }] },
    })),
  },
});

type Sources = {
  stars?: number[][];
  starsReply?: () => Response;
  views?: () => Response;
  charts?: () => Response;
};
function github({
  stars = [[1000, 200], [34]],
  starsReply,
  views = () => badge("12,345"),
  charts = () => json({ data: { user: user() } }),
}: Sources) {
  const fetch = vi.fn(async (url: string, init?: RequestInit) => {
    if (url.includes("komarev")) return views();
    const { query, variables } = JSON.parse(String(init!.body));
    if (!query.includes("stargazerCount")) return charts();
    if (starsReply) return starsReply();
    const i = Number(variables.after ?? 0);
    return json({
      data: {
        user: {
          repositories: {
            pageInfo: {
              hasNextPage: i + 1 < stars.length,
              endCursor: String(i + 1),
            },
            nodes: stars[i]!.map((stargazerCount) => ({ stargazerCount })),
          },
        },
      },
    });
  });
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

async function run(
  sources: Sources,
  files: Record<string, string> = {},
  env: Record<string, string> = {},
) {
  const box = sandbox({
    "readme/poster/digits.json": DIGITS,
    "data/github.json": streak(40, 90),
    ...files,
  });
  const fetch = github(sources);
  const out = captureConsole();
  for (const [k, v] of Object.entries({
    GITHUB_TOKEN: "t",
    GH_TOKEN: "",
    README_LOGIN: "",
    ...env,
  }))
    vi.stubEnv(k, v);
  await box.run(SCRIPT);
  return { box, out: out.text(), fetch };
}
const label = (svg: string) => /aria-label="([^"]*)"/.exec(svg)![1];
const down = () => json({}, 503);

describe("the README charts", () => {
  it("draws every image from live figures", async () => {
    const { box, out } = await run({});
    expect(out.match(/^wrote readme\//gm)).toHaveLength(7);
    expect(process.exitCode).toBeUndefined();
    const numbers = box.read("readme/poster/numbers.dark.svg");
    expect(label(numbers)).toBe(
      "1,234 stars across 3 public repositories. 12,345 profile views. A 40-day contribution streak, longest 90 days.",
    );
    expect(numbers).toContain("LONGEST 90 DAYS");
    expect(label(box.read("readme/voice/languages.light.svg"))).toBe(
      "Share of code by language across public repositories: Rust 60 percent, TypeScript 30 percent, C 6 percent, Shell 3 percent, CSS 1 percent, Other 1 percent",
    );
    expect(box.read("readme/voice/languages.light.svg")).toContain(">&lt;1%<");
    expect(label(box.read("readme/voice/year.light.svg"))).toBe(
      "Contributions per week over the last 52 weeks: 8268 in total, 312 in the busiest week.",
    );
    expect(label(box.read("readme/voxel/skyline.svg"))).toBe(
      "Contributions per day over the last 30 weeks, drawn as a skyline. The busiest day had 52.",
    );
  });

  it("says when the streak is a record, and shrinks very long figures to fit", async () => {
    const { box } = await run(
      { stars: [[123456789]], views: () => badge("987,654,321") },
      { "data/github.json": streak(90, 90) },
    );
    const svg = box.read("readme/poster/numbers.light.svg");
    expect(svg).toContain("PERSONAL BEST, AND COUNTING");
    const right = [
      ...svg.matchAll(/<rect [^>]*x="([\d.]+)"[^>]*width="([\d.]+)"/g),
    ].map((m) => Number(m[1]) + Number(m[2]));
    expect(Math.max(...right)).toBeLessThanOrEqual(846.01);
  });

  it("draws an account with nothing in it yet", async () => {
    const { box } = await run({
      charts: () => json({ data: { user: user([week(0), week(0)], []) } }),
    });
    expect(label(box.read("readme/voice/year.light.svg"))).toContain(
      "0 in total",
    );
    expect(label(box.read("readme/voxel/skyline.svg"))).toContain("had 0.");
  });

  it("keeps the previous figures for whatever is down", async () => {
    const first = await run({});
    const drawn = first.box.read("readme/poster/numbers.light.svg");
    const { box, out } = await run(
      { starsReply: down, views: down },
      {
        "readme/poster/numbers.light.svg": drawn,
        "data/github.json": streak(null, null),
      },
    );
    expect(out).toContain("Stars not updated: stars: 503");
    expect(out).toContain("Views not updated: views: 503");
    expect(out).toContain("Streak not updated: no contribution data");
    expect(process.exitCode).toBe(1);
    expect(box.read("readme/poster/numbers.light.svg")).toBe(drawn);
  });

  it.each<[string, Sources, string]>([
    [
      "views",
      { views: () => new Response("<svg></svg>") },
      "views: no number in the badge",
    ],
    [
      "stars",
      { starsReply: () => json({ errors: ["nope"] }) },
      'stars: ["nope"]',
    ],
  ])(
    "does not draw the numbers with no %s now or before",
    async (_, sources, why) => {
      const { box, out } = await run(sources);
      expect(out).toContain(why);
      expect(out).toContain(
        "Numbers not updated: numbers panel: no current or previous",
      );
      expect(box.exists("readme/poster/numbers.light.svg")).toBe(false);
      // an old panel that does not hold the figure is no help either
      const again = await run(sources, {
        "readme/poster/numbers.light.svg": "<svg/>",
      });
      expect(again.out).toContain("Numbers not updated");
    },
  );

  it("keeps the old streak from an unreadable snapshot out of the picture", async () => {
    const { out } = await run({}, { "data/github.json": "{}" });
    expect(out).toContain("Streak not updated: no contribution data");
    expect(out).toContain("Numbers not updated");
  });

  it.each([
    ["an error list", () => json({ errors: ["bad"] }), 'GitHub API: ["bad"]'],
    [
      "a message",
      () => json({ message: "Bad credentials" }, 401),
      'GitHub API: "Bad credentials"',
    ],
    ["no body worth reading", () => json({}, 500), "GitHub API: 500"],
    ["no such user", () => json({ data: { user: null } }), "GitHub API: 200"],
    ["no data", () => json({}), "GitHub API: 200"],
  ])(
    "leaves the charts alone when GitHub answers with %s",
    async (_, charts, why) => {
      const { box, out } = await run({ charts });
      expect(out).toContain(`Charts not updated: ${why}`);
      expect(process.exitCode).toBe(1);
      expect(box.exists("readme/voxel/skyline.svg")).toBe(false);
    },
  );

  it("needs a token, and can draw another account", async () => {
    const { out } = await run({}, {}, { GITHUB_TOKEN: "" });
    expect(out).toContain("Charts not updated: GITHUB_TOKEN is not set");
    const other = await run({}, {}, { README_LOGIN: "octocat" });
    expect(
      other.fetch.mock.calls.some(([u]) => u.endsWith("username=octocat")),
    ).toBe(true);
  });
});
