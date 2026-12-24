import type { Project } from "@/lib/content";

/** A project with every fact filled in; pass overrides to take some away. */
export function project(overrides: Partial<Project> = {}): Project {
  return {
    slug: "sample-app",
    name: "SampleApp",
    repo: "Owner/SampleApp",
    url: "https://github.com/Owner/SampleApp",
    private: false,
    category: "Desktop App",
    featured: 1,
    tagline: "A tagline.",
    summary: "A summary.",
    logo: null,
    art: true,
    demo: "https://demo.example/",
    homepage: "https://home.example/",
    screenshots: [],
    stars: 1200,
    forks: 3,
    language: "Rust",
    languages: [
      { name: "Rust", color: "#dea584", share: 99.8 },
      { name: "Shell", color: "#89e051", share: 0.2 },
    ],
    topics: ["desktop"],
    releases: [
      {
        tag: "v1.0.0",
        name: "First release",
        date: "2026-11-02T00:00:00Z",
        url: "https://github.com/Owner/SampleApp/releases/tag/v1.0.0",
      },
    ],
    commits: [
      {
        sha: "abc1234",
        message: "Fix the thing",
        date: "2026-11-03T00:00:00Z",
        url: "https://github.com/Owner/SampleApp/commit/abc1234",
      },
      {
        sha: "def5678",
        message: "",
        date: "2026-11-01T00:00:00Z",
        url: "https://github.com/Owner/SampleApp/commit/def5678",
      },
    ],
    createdAt: "2025-01-05T00:00:00Z",
    pushedAt: "2026-11-03T00:00:00Z",
    status: "active",
    writeup: "Some **words** about it.",
    hasReadme: true,
    readmePath: "Owner/SampleApp/README.md",
    defaultBranch: "main",
    source: "content",
    ...overrides,
  };
}

/** A private project: a name and a category, and nothing from GitHub. */
export function bareProject(overrides: Partial<Project> = {}): Project {
  return project({
    slug: "secret",
    name: "secret",
    url: null,
    private: true,
    category: "Other",
    featured: null,
    tagline: null,
    summary: "",
    art: false,
    demo: null,
    homepage: null,
    stars: null,
    forks: null,
    language: null,
    languages: [],
    topics: [],
    releases: [],
    commits: [],
    createdAt: null,
    pushedAt: null,
    status: "private",
    writeup: "",
    hasReadme: false,
    readmePath: null,
    defaultBranch: null,
    ...overrides,
  });
}
