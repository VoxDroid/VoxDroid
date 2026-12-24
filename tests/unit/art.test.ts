import fs from "node:fs";
import sharp from "sharp";
import { afterEach, describe, expect, it, vi } from "vitest";
import { captureConsole, sandbox } from "./support/sandbox";

const SCRIPT = "scripts/editions/art.mts";

/** A disc of colour on transparency, or a full-bleed rectangle. */
const picture = (
  width: number,
  height: number,
  format: "png" | "jpeg" = "png",
) =>
  sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${
        format === "jpeg"
          ? '<rect width="100%" height="100%" fill="#456"/><rect width="50%" height="60%" fill="#fc9"/>'
          : ""
      }<circle cx="50%" cy="50%" r="30%" fill="#a33"/></svg>`,
    ),
  )
    [format]()
    .toBuffer();

const project = (yaml: string) => `---\nrepo: a/b\n${yaml}\n---\n`;

async function repo(files: Record<string, string | Buffer> = {}) {
  return sandbox({
    [SCRIPT]: "generator",
    "scripts/editions/print.mts": "maths",
    "public/profile/VoxDroid.jpg": await picture(64, 64, "jpeg"),
    "public/logo.png": await picture(40, 40),
    "content/projects/app.md": project("logo: /logo.png"),
    ...files,
  });
}
async function draw(box: Awaited<ReturnType<typeof repo>>) {
  const out = captureConsole();
  await box.run(SCRIPT);
  await vi.waitFor(
    () => {
      if (!/^Art( generation failed)?: /m.test(out.text()))
        throw new Error("still drawing");
    },
    { timeout: 60000, interval: 50 },
  );
  vi.restoreAllMocks();
  return out.text();
}

afterEach(() => {
  vi.doUnmock("sharp");
});

describe("the edition artwork", () => {
  it("draws the portrait, the panel and each square logo, once", async () => {
    const box = await repo({
      "public/wide.png": await picture(80, 20),
      "public/shot.png": await picture(30, 20),
      "content/projects/wide.md": project("logo: /wide.png"),
      "content/projects/emblem.md": project("logo: /logo.png\nartwork: false"),
      "content/projects/plain.md": project("screenshots: [/shot.png]"),
      "content/projects/notes.txt": "not a project",
      "public/art/projects/removed/cyan.webp": "old",
    });
    const first = await draw(box);
    expect(first.split("\n").sort()).toEqual([
      "Art: 3 groups, 3 redrawn.",
      "drew cyan-panel",
      "drew portrait",
      "drew project:app",
    ]);
    expect(Object.keys(JSON.parse(box.read("data/art-manifest.json")))).toEqual(
      ["cyan-panel", "portrait", "project:app"],
    );
    expect(JSON.parse(box.read("data/image-sizes.json"))).toEqual({
      "/logo.png": [40, 40],
      "/profile/VoxDroid.jpg": [64, 64],
      "/shot.png": [30, 20],
      "/wide.png": [80, 20],
    });
    for (const group of ["portrait", "projects/app"]) {
      expect(box.read(`public/art/${group}/riso-key.svg`)).toContain("h.01");
      for (const file of ["xerox", "cyan"]) {
        const { channels } = await sharp(
          fs.readFileSync(box.at(`public/art/${group}/${file}.webp`)),
        ).stats();
        expect(channels[3]!.stdev).toBeGreaterThan(5); // not blank, not solid
      }
    }
    expect(fs.readdirSync(box.at("public/art/projects"))).toEqual(["app"]);

    expect(await draw(box)).toBe("Art: 3 groups, 0 redrawn.");
    fs.rmSync(box.at("public/art/cyan-panel.webp"));
    expect(await draw(box)).toContain("Art: 3 groups, 1 redrawn.");
  }, 120000);

  it.each([
    ["logo", "app.md: logo /gone.png does not exist"],
    ["screenshots", "/gone.png is named in content but does not exist"],
  ])(
    "names a missing file in %s",
    async (field, why) => {
      const box = await repo({
        "content/projects/app.md": project(
          field === "logo" ? "logo: /gone.png" : "screenshots: [/gone.png]",
        ),
      });
      expect(await draw(box)).toContain(`Art generation failed: ${why}`);
      expect(process.exitCode).toBe(1);
    },
    120000,
  );

  it("stops if the image library changes how it returns a blurred field", async () => {
    vi.doMock("sharp", () => ({
      default: (...args: Parameters<typeof sharp>) => {
        const image = sharp(...args);
        // one channel in, but three out, as sharp does without extractChannel
        image.extractChannel = () => image;
        return image;
      },
    }));
    expect(await draw(await repo())).toMatch(
      /Art generation failed: blur returned \d+x\d+x3, expected/,
    );
  });

  it("reports a failure that is not an Error", async () => {
    vi.doMock("sharp", () => ({
      default: () => ({
        metadata: () => Promise.reject("no decoder"),
      }),
    }));
    expect(await draw(await repo())).toBe("Art generation failed: no decoder");
  });
});

describe("slice-screens", () => {
  const run = async (...args: string[]) => {
    const box = sandbox();
    box.write("page.png", await picture(1200, 700));
    const out = captureConsole();
    vi.spyOn(process, "exit").mockImplementation(((code: number) => {
      throw new Error(`exit ${code}`);
    }) as never);
    const result = await box
      .run(
        "scripts/dev/slice-screens.mjs",
        ...args.map((a) => a.replace("@", box.root)),
      )
      .catch((e: Error) => e.message);
    return { box, out: out.text(), result };
  };

  it("cuts a tall screenshot into pieces", async () => {
    const { box, out } = await run("@/page.png", "@/cut", "300");
    expect(out).toBe("1200x700: 3 slices");
    const last = await sharp(fs.readFileSync(box.at("cut-02.png"))).metadata();
    expect([last.width, last.height]).toEqual([1100, 92]);
    expect((await run("@/page.png", "@/cut")).out).toBe("1200x700: 1 slices");
  });

  it("explains how to use it", async () => {
    for (const args of [[], ["@/page.png"]]) {
      const { out, result } = await run(...args);
      expect(result).toBe("exit 1");
      expect(out).toContain("usage:");
    }
  });
});
