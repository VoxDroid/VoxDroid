import fs from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";

/* The loaders that read content/ and data/, including what they keep in memory in production. */
beforeEach(() => {
  vi.resetModules();
});

const load = () => import("@/lib/content");
const reads = () =>
  vi.spyOn(fs, "readFileSync") as unknown as {
    mock: { calls: [string][] };
    mockClear(): void;
  };
const count = (spy: ReturnType<typeof reads>, name: string) =>
  spy.mock.calls.filter(([f]) => String(f).endsWith(name)).length;

describe("loading content", () => {
  it("reads the files once in production, and every time in development", async () => {
    const spy = reads();
    const dev = await load();
    dev.getHomeData();
    dev.imageSize("/profile/VoxDroid.jpg");
    const first = count(spy, "github.json");
    dev.getHomeData();
    dev.imageSize("/profile/VoxDroid.jpg");
    expect(count(spy, "github.json")).toBe(first * 2);
    expect(count(spy, "image-sizes.json")).toBe(2);

    vi.resetModules();
    vi.stubEnv("NODE_ENV", "production");
    spy.mockClear();
    const prod = await load();
    prod.getHomeData();
    prod.getHomeData();
    prod.imageSize("/profile/VoxDroid.jpg");
    prod.imageSize("/profile/VoxDroid.jpg");
    expect(count(spy, "github.json")).toBe(1);
    expect(count(spy, "image-sizes.json")).toBe(1);
  });

  it("explains a missing image size", async () => {
    const { imageSize } = await load();
    expect(() => imageSize("/nope.png")).toThrow(/run npm run art/);
  });

  it("finds a project and its README, and only README files", async () => {
    const { getProject, getReadme } = await load();
    expect(getProject("galamay")?.name).toBe("Galamay");
    expect(getProject("nope")).toBeNull();
    expect(getReadme("galamay")).toContain("Galamay");
    expect(getReadme("nope")).toBeNull();
    expect(getReadme("../github")).toBeNull();
  });

  it("names the artwork of a project and of the portrait", async () => {
    const { artPaths } = await load();
    expect(artPaths("krnr").cyan).toBe("/art/projects/krnr/cyan.webp");
    expect(artPaths(null).xerox).toBe("/art/portrait/xerox.webp");
  });

  it("refuses a broken GitHub snapshot", async () => {
    vi.spyOn(fs, "readFileSync").mockReturnValue('{"login":""}');
    const { getSnapshot } = await import("@/lib/content/github");
    expect(getSnapshot).toThrow(/data\/github\.json is invalid/);
  });

  it("works before any artwork has been drawn", async () => {
    const exists = fs.existsSync;
    vi.spyOn(fs, "existsSync").mockImplementation(
      (f) => !String(f).endsWith("art-manifest.json") && exists(f),
    );
    const { getProjects } = await load();
    expect(getProjects().every((p) => !p.art)).toBe(true);
  });
});
