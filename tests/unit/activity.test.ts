import { describe, expect, it, vi } from "vitest";
import { captureConsole, json, sandbox } from "./support/sandbox";

const SCRIPT = "scripts/readme/activity.mjs";
const NOW = new Date("2026-12-24T12:00:00Z");
const README =
  "before\n<!--RECENT_ACTIVITY:start-->\nold\n<!--RECENT_ACTIVITY:end-->\nafter\n";

const event = (
  type: string,
  day: string,
  payload: object = {},
  repo = "VoxDroid/App",
) => ({
  type,
  created_at: `2026-12-${day}T10:00:00Z`,
  repo: { name: repo },
  payload,
});
const pull = (day: string, action: string, number: number, merged?: boolean) =>
  event("PullRequestEvent", day, {
    action,
    number,
    ...(merged === undefined ? {} : { pull_request: { merged } }),
  });
const release = (day: string, tag: string) =>
  event("ReleaseEvent", day, {
    action: "published",
    release: { tag_name: tag, html_url: `https://r.example/${tag}` },
  });
const issue = (day: string, action: string, number: number, title = "Bug") =>
  event("IssuesEvent", day, {
    action,
    issue: { number, title, html_url: `https://i.example/${number}` },
  });
const review = (day: string, number: number) =>
  event("PullRequestReviewEvent", day, { pull_request: { number } });
const commits = (
  nameWithOwner: string,
  counts: number[],
  isPrivate = false,
) => ({
  repository: { nameWithOwner, isPrivate },
  contributions: {
    nodes: counts.map((commitCount, i) => ({
      occurredAt: `2026-12-1${i}T00:00:00Z`,
      commitCount,
    })),
  },
});

type Github = {
  pages?: unknown[][];
  repos?: unknown[];
  events?: () => Response;
  graphql?: () => Response;
  pull?: () => Response;
};
function github({ pages = [[]], repos = [], events, graphql, pull }: Github) {
  const fetch = vi.fn(async (url: string) => {
    if (url.endsWith("/graphql"))
      return graphql
        ? graphql()
        : json({
            data: {
              user: {
                contributionsCollection: {
                  commitContributionsByRepository: repos,
                },
              },
            },
          });
    if (url.includes("/pulls/"))
      return pull ? pull() : json({ title: 'Make <b> & "c" work' });
    if (events) return events();
    return json(pages[Number(/&page=(\d)/.exec(url)![1]) - 1]);
  });
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

async function run(
  api: Github,
  files: Record<string, string> = { "README.md": README },
  env: Record<string, string> = {},
) {
  const box = sandbox(files);
  const fetch = github(api);
  const out = captureConsole();
  for (const [k, v] of Object.entries({
    GITHUB_TOKEN: "t",
    GH_TOKEN: "",
    README_LOGIN: "",
    README_TZ: "UTC",
    ...env,
  }))
    vi.stubEnv(k, v);
  vi.useFakeTimers({ now: NOW, toFake: ["Date"] });
  try {
    await box.run(SCRIPT);
  } finally {
    vi.useRealTimers();
  }
  return { box, out: out.text(), fetch };
}
const rows = (text: string) =>
  [...text.matchAll(/<tr><td>(.*?)<\/td><td>(.*?)<\/td><\/tr>/g)].map(
    (m) => `${m[1]}: ${m[2]!.replace(/<[^>]+>/g, "")}`,
  );

describe("the README's recent activity", () => {
  it("groups events per repository, newest first, and links them", async () => {
    const { box, out } = await run({
      pages: [
        [
          release("23", "v2"),
          release("20", "v1"),
          pull("22", "opened", 5),
          pull("22", "closed", 5, true),
          pull("21", "merged", 4),
          pull("21", "closed", 4, true),
          pull("21", "opened", 4),
          pull("19", "closed", 3, false),
          pull("19", "closed", 2),
          issue("18", "closed", 9),
          issue("17", "opened", 8),
          issue("17", "labeled", 8),
          review("16", 7),
          event("PullRequestReviewEvent", "16"),
          event("CreateEvent", "15", { ref_type: "repository" }),
          event("CreateEvent", "15", { ref_type: "branch" }),
          event("ReleaseEvent", "15", { action: "edited" }),
          event("WatchEvent", "14"),
          release("01", "too-old"),
        ],
      ],
      repos: [
        commits("VoxDroid/App", [1, 2]),
        commits("Else/Where", [1]),
        commits("VoxDroid/Hidden", [5], true),
        commits("VoxDroid/VoxDroid", [50]),
        commits("VoxDroid/Empty", []),
      ],
    });
    expect(out).toContain("updated README.md");
    const text = box.read("README.md");
    expect(rows(text)).toEqual([
      "Dec&nbsp;23: Released 2 versions of App, latest v2",
      "Dec&nbsp;22: Merged 2 pull requests in App, latest #5 Make &lt;b&gt; &amp; &quot;c&quot; work",
      "Dec&nbsp;18: Closed #9 Bug in App",
      "Dec&nbsp;17: Opened #8 Bug in App",
      "Dec&nbsp;16: Reviewed #7 in App",
      "Dec&nbsp;15: Created App",
      "Dec&nbsp;11: Pushed 3 commits to App",
    ]);
    expect(text).toContain('<a href="https://github.com/VoxDroid/App">App</a>');
    expect(text).toContain(
      "Last 14 days: 4 commits, 2 pull requests merged, 1 issue closed, 2 releases. Updated Dec 24, 2026",
    );
    expect(text).toMatch(/^before\n<!--RECENT[\s\S]*end-->\nafter\n$/);
  });

  it("words one and several of each kind differently", async () => {
    const single = await run({
      pages: [
        [release("23", "v2"), pull("22", "merged", 5), pull("21", "opened", 6)],
      ],
      repos: [commits("Else/Where", [1])],
      pull: () => json({}, 404),
    });
    expect(rows(single.box.read("README.md"))).toEqual([
      "Dec&nbsp;23: Released v2 of App",
      "Dec&nbsp;22: Merged #5 in App",
      "Dec&nbsp;21: Opened #6 in App",
      "Dec&nbsp;10: Pushed 1 commit to Else/Where",
    ]);
    const long = "word ".repeat(30);
    const several = await run({
      pages: [
        [
          pull("22", "opened", 5),
          pull("23", "opened", 5),
          pull("21", "opened", 6),
          issue("20", "closed", 1, long),
          issue("20", "closed", 2),
          issue("19", "opened", 3),
          issue("19", "opened", 4),
          review("18", 7),
          review("18", 8),
        ],
      ],
    });
    const lines = rows(several.box.read("README.md"));
    expect(lines.map((l) => l.replace(/ Make.*| word.*| Bug.*/, ""))).toEqual([
      "Dec&nbsp;22: Opened 2 pull requests in App, latest #5",
      "Dec&nbsp;20: Closed 2 issues in App, latest #1",
      "Dec&nbsp;19: Opened 2 issues in App, latest #3",
      "Dec&nbsp;18: Reviewed 2 pull requests in App, latest #7",
    ]);
    expect(lines[1]).toMatch(/#1 (word ){14}w…$/);
  });

  it("says so when it has been quiet, and in every edition with the markers", async () => {
    const { box, out } = await run(
      {},
      {
        "README.md": "no markers here",
        "readme/backups/voice.md": README,
        "readme/backups/notes.txt": README,
      },
      { README_TZ: "" },
    );
    expect(out).toMatch(/^updated readme.backups.voice\.md$/);
    expect(box.read("readme/backups/voice.md")).toContain(
      "<p>Building quietly.</p>\n<sub>Nothing public in the last 14 days. Updated Dec 24, 2026, 9:00 PM",
    );
    expect(box.read("README.md")).toBe("no markers here");
    expect(box.read("readme/backups/notes.txt")).toBe(README);
  });

  it("says so when no file has the markers", async () => {
    expect((await run({}, {})).out).toBe("No README has the activity markers.");
  });

  it("reads up to three pages, stopping once events are too old", async () => {
    const page = (day: string) =>
      Array.from({ length: 100 }, () => event("WatchEvent", day));
    const pageCalls = (f: { mock: { calls: unknown[][] } }) =>
      f.mock.calls.filter(([u]) => String(u).includes("/events/")).length;
    const busy = await run({ pages: [page("20"), page("19"), page("18")] });
    expect(pageCalls(busy.fetch)).toBe(3);
    const older = await run({ pages: [page("20"), page("02")] });
    expect(pageCalls(older.fetch)).toBe(2);
  });

  it.each([
    ["with an error list", () => json({ errors: ["slow down"] }), "slow down"],
    ["with a refusal", () => json({}, 403), "403"],
  ])(
    "carries on without commit counts when GitHub answers %s",
    async (_, graphql, why) => {
      const { box, out } = await run({
        pages: [[release("23", "v2")]],
        graphql,
      });
      expect(out).toContain("Commit counts skipped: GraphQL: ");
      expect(out).toContain(why);
      expect(box.read("README.md")).toContain("Last 14 days: 1 release.");
    },
  );

  it.each([
    [
      "GitHub is down",
      {},
      "GET users/VoxDroid/events/public?per_page=100&page=1 returned 502",
    ],
    ["there is no token", { GITHUB_TOKEN: "" }, "GITHUB_TOKEN is not set"],
  ])("keeps the old text when %s", async (_, env, why) => {
    const { box, out } = await run(
      { events: () => json({}, 502) },
      undefined,
      env,
    );
    expect(out).toBe(`Activity not updated: ${why}`);
    expect(process.exitCode).toBe(1);
    expect(box.read("README.md")).toBe(README);
  });

  it("can write about another account", async () => {
    const { fetch } = await run({}, {}, { README_LOGIN: "octocat" });
    expect(fetch.mock.calls[0]![0]).toContain("users/octocat/");
  });
});
