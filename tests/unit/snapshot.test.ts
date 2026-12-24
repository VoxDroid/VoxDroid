import { describe, expect, it, vi } from "vitest";
import { captureConsole, json, sandbox } from "./support/sandbox";

const SCRIPT = "scripts/github/snapshot.mjs";
const project = (repo: string, extra = "") =>
  `---\nrepo: "${repo}"\nname: "X"\n${extra}---\n`;

function repo(name: string, overrides: Record<string, unknown> = {}) {
  return {
    name,
    nameWithOwner: `VoxDroid/${name}`,
    description: `${name} description`,
    url: `https://github.com/VoxDroid/${name}`,
    homepageUrl: "https://home.example",
    stargazerCount: 5,
    forkCount: 1,
    isArchived: false,
    isFork: false,
    createdAt: "2025-01-01T00:00:00Z",
    pushedAt: "2026-12-01T00:00:00Z",
    defaultBranchRef: { name: "trunk" },
    primaryLanguage: { name: "Rust", color: "#dea584" },
    languages: {
      edges: [
        { size: 300, node: { name: "Rust", color: "#dea584" } },
        { size: 100, node: { name: "Odd", color: null } },
      ],
    },
    repositoryTopics: { nodes: [{ topic: { name: "zeta" } }] },
    releases: {
      nodes: [
        {
          tagName: "v2",
          name: "",
          publishedAt: "2026-12-01T00:00:00Z",
          url: "https://r.example/2",
          isPrerelease: false,
        },
        {
          tagName: "v3-rc",
          name: "RC",
          publishedAt: "2026-12-02T00:00:00Z",
          url: "https://r.example/3",
          isPrerelease: true,
        },
      ],
    },
    ...overrides,
  };
}

const bare = repo("Bare", {
  description: null,
  homepageUrl: null,
  defaultBranchRef: null,
  primaryLanguage: null,
  languages: { edges: [] },
  repositoryTopics: { nodes: [{ topic: { name: "portfolio" } }] },
  releases: { nodes: [] },
});

const event = (
  type: string,
  day: string,
  payload: object = {},
  name = "Alpha",
) => ({
  type,
  created_at: `2026-12-${day}T10:00:00Z`,
  repo: { name: `VoxDroid/${name}` },
  payload,
});

type Github = {
  pages?: ReturnType<typeof repo>[][];
  events?: unknown[] | null;
  commits?: unknown;
  readme?: (repo: string) => Response;
  graphql?: () => Response;
};

/** Answers the script's requests the way api.github.com does. */
function github({
  pages = [[repo("Alpha"), bare], [repo("Forked", { isFork: true })]],
  events = [],
  commits,
  readme = (r) =>
    r.endsWith("Alpha")
      ? json({
          path: "docs/README.md",
          content: Buffer.from("# Alpha\n").toString("base64"),
        })
      : json({}, 404),
  graphql,
}: Github = {}) {
  const fetch = vi.fn(async (url: string, init?: RequestInit) => {
    if (!url.endsWith("/graphql")) {
      if (url.includes("/events/"))
        return events ? json(events) : json({}, 404);
      return readme(url.replace(/.*repos\/(.*)\/readme/, "$1"));
    }
    if (graphql) return graphql();
    const { query, variables } = JSON.parse(String(init!.body)) as {
      query: string;
      variables: Record<string, string>;
    };
    if (query.includes("repositories(first")) {
      const i = Number(variables.after ?? 0);
      return json({
        data: {
          user: {
            repositories: {
              nodes: pages[i],
              pageInfo: {
                hasNextPage: i + 1 < pages.length,
                endCursor: String(i + 1),
              },
            },
          },
        },
      });
    }
    if (query.includes("history(first"))
      return json({
        data:
          commits !== undefined
            ? commits
            : {
                repository: {
                  defaultBranchRef: {
                    target: {
                      history: {
                        nodes: [
                          {
                            oid: "0123456789",
                            messageHeadline: "Do it",
                            committedDate: "2026-12-01T00:00:00Z",
                            url: "https://c.example",
                          },
                        ],
                      },
                    },
                  },
                },
              },
      });
    if (query.includes("contributionCalendar")) {
      const year = variables.from!.slice(0, 4);
      return json({
        data: {
          user: {
            contributionsCollection: {
              contributionCalendar: {
                weeks: [
                  {
                    contributionDays: [
                      { date: `${year}-12-21`, contributionCount: 0 },
                      { date: `${year}-12-22`, contributionCount: 2 },
                      { date: `${year}-12-23`, contributionCount: 3 },
                    ],
                  },
                ],
              },
            },
          },
        },
      });
    }
    return json({
      data: {
        user: {
          login: "VoxDroid",
          createdAt: "2025-03-01T00:00:00Z",
          followers: { totalCount: 25 },
          following: { totalCount: 4 },
        },
      },
    });
  });
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

async function snapshot(box: ReturnType<typeof sandbox>, token = "t") {
  vi.stubEnv("GITHUB_TOKEN", token);
  vi.stubEnv("GH_TOKEN", "");
  vi.useFakeTimers({ now: new Date("2026-12-24T12:00:00Z"), toFake: ["Date"] });
  const out = captureConsole();
  try {
    await box.run(SCRIPT);
    await vi.waitFor(
      () => {
        if (!/Snapshot/.test(out.text())) throw new Error("still running");
      },
      { timeout: 5000 },
    );
  } finally {
    vi.useRealTimers();
  }
  return out.text();
}

const files = () => ({
  "content/projects/alpha.md": project("VoxDroid/Alpha"),
  "content/projects/gone.md": project("VoxDroid/Gone"),
  "content/projects/secret.md": project("VoxDroid/Secret", "private: true\n"),
  "content/projects/notes.txt": "not a project",
});

describe("the GitHub snapshot", () => {
  it("writes the profile, the named and tagged repos, and their READMEs", async () => {
    const box = sandbox({ ...files(), "data/readme/old.md": "gone" });
    github();
    const out = await snapshot(box);
    expect(out).toContain("Skipped voxdroid/gone");
    expect(out).toContain("Snapshot: 2 repos, 2 file(s) updated.");
    expect(process.exitCode).toBeUndefined();

    const data = JSON.parse(box.read("data/github.json"));
    expect(Object.keys(data.repos)).toEqual(["alpha", "bare"]);
    expect(data.profile).toMatchObject({
      followers: 25,
      publicRepos: 3,
      stars: 10,
    });
    expect(data.contributions).toMatchObject({
      total: 10,
      lastYear: 5,
      weeks: [5],
      longest: 2,
      current: 2,
    });
    expect(data.languages).toEqual([
      { name: "Rust", share: 75 },
      { name: "Odd", share: 25 },
    ]);
    expect(data.repos.alpha).toMatchObject({
      defaultBranch: "trunk",
      readmePath: "VoxDroid/Alpha/docs/README.md",
      hasReadme: true,
      releases: [{ tag: "v2", name: "v2" }],
      commits: [{ sha: "0123456", message: "Do it" }],
      languages: [{ color: "#dea584" }, { color: "#888888" }],
    });
    expect(data.repos.bare).toMatchObject({
      description: "",
      homepage: "",
      language: "",
      defaultBranch: "main",
      readmePath: "VoxDroid/Bare/README.md",
      hasReadme: false,
    });
    expect(box.read("data/readme/alpha.md")).toBe("# Alpha\n");
    expect(box.exists("data/readme/old.md")).toBe(false);
  });

  it("changes nothing on a quiet day, whatever the line endings", async () => {
    const box = sandbox(files());
    github();
    await snapshot(box);
    const before = box.read("data/github.json");
    box.write("data/readme/alpha.md", "# Alpha\r\n");
    github();
    expect(await snapshot(box)).toContain("0 file(s) updated");
    expect(box.read("data/github.json")).toBe(before);
    expect(box.read("data/readme/alpha.md")).toBe("# Alpha\r\n");
  });

  it("copes with an empty account", async () => {
    const box = sandbox({
      "content/projects/alpha.md": project("VoxDroid/Bare"),
    });
    github({ pages: [[bare]], events: null, commits: { repository: null } });
    await snapshot(box);
    const data = JSON.parse(box.read("data/github.json"));
    expect(data).toMatchObject({ activity: [], languages: [] });
    expect(data.repos.bare.commits).toEqual([]);
  });

  it("words the recent activity, newest first, one line per repo and day", async () => {
    const box = sandbox(files());
    github({
      events: [
        event("PushEvent", "01"),
        event("PushEvent", "10"),
        event("PushEvent", "10"),
        event("CreateEvent", "11", { ref_type: "repository" }),
        event("CreateEvent", "11", { ref_type: "branch" }),
        event("ReleaseEvent", "12", { release: { tag_name: "v2" } }),
        event("ReleaseEvent", "13", {}),
        event("PullRequestEvent", "14", {
          action: "closed",
          number: 7,
          pull_request: { merged: true },
        }),
        event("PullRequestEvent", "14", { action: "opened", number: 8 }),
        event("IssuesEvent", "15", { action: "closed", issue: { number: 3 } }),
        event("IssuesEvent", "15", { action: "opened", issue: { number: 4 } }),
        event("WatchEvent", "16"),
      ],
    });
    await snapshot(box);
    const { activity } = JSON.parse(box.read("data/github.json"));
    expect(activity.map((a: { text: string }) => a.text)).toEqual([
      "Closed issue #3 in Alpha",
      "Merged #7 in Alpha",
      "Released a version of Alpha",
      "Released v2 of Alpha",
      "Created Alpha",
      "Pushed to Alpha",
      "Pushed to Alpha",
    ]);
  });

  it("keeps ten lines of activity", async () => {
    const box = sandbox(files());
    github({
      events: Array.from({ length: 14 }, (_, i) =>
        event("PushEvent", "10", {}, `Repo${i}`),
      ),
    });
    await snapshot(box);
    expect(JSON.parse(box.read("data/github.json")).activity).toHaveLength(10);
  });

  it.each<[string, Github, RegExp]>([
    [
      "is down",
      { graphql: () => new Response("<html>", { status: 502 }) },
      /502 with a non-JSON body: <html>/,
    ],
    [
      "reports an error",
      { graphql: () => json({ errors: ["bad query"] }) },
      /GraphQL: \["bad query"\]/,
    ],
    ["refuses the token", { graphql: () => json({}, 401) }, /GraphQL: 401/],
    [
      "fails on a README",
      { readme: () => json({}, 500) },
      /readme returned 500/,
    ],
  ])(
    "leaves the old snapshot alone when GitHub %s",
    async (_, api, message) => {
      const box = sandbox({ ...files(), "data/github.json": "the old one" });
      github(api);
      expect(await snapshot(box)).toMatch(message);
      expect(process.exitCode).toBe(1);
      expect(box.read("data/github.json")).toBe("the old one");
    },
  );

  it("needs a token", async () => {
    const box = sandbox(files());
    const fetch = github();
    expect(await snapshot(box, "")).toContain("GITHUB_TOKEN is not set");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("does nothing when another file imports it", async () => {
    const fetch = github();
    vi.resetModules();
    const { contentRepos } = await import("../../scripts/github/snapshot.mjs");
    expect(fetch).not.toHaveBeenCalled();
    const box = sandbox({ "bad.md": "no repo here" });
    expect(() => contentRepos(box.root)).toThrow("bad.md has no repo: line");
  });
});
