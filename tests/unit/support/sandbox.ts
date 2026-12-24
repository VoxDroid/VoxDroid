import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath as realFileURLToPath } from "node:url";
import { afterEach, vi } from "vitest";

const repo = process.cwd();
const made: string[] = [];

afterEach(() => {
  vi.doUnmock("node:url");
  process.exitCode = undefined;
  for (const dir of made.splice(0))
    fs.rmSync(dir, { recursive: true, force: true });
});

/**
 * The scripts find the repository from their own address (import.meta.url) and write into it. This
 * gives them an empty folder to work in instead, so a test can never touch the real files.
 */
export function sandbox(files: Record<string, string | Buffer> = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "voxdroid-test-"));
  made.push(root);
  const at = (file: string) => path.join(root, file);
  const write = (file: string, content: string | Buffer) => {
    fs.mkdirSync(path.dirname(at(file)), { recursive: true });
    fs.writeFileSync(at(file), content);
  };
  for (const [file, content] of Object.entries(files)) write(file, content);
  vi.doMock("node:url", () => {
    const fileURLToPath = (url: string | URL) =>
      path.join(root, path.relative(repo, realFileURLToPath(url)));
    return { fileURLToPath, default: { fileURLToPath } };
  });
  return {
    root,
    at,
    write,
    read: (file: string) => fs.readFileSync(at(file), "utf8"),
    exists: (file: string) => fs.existsSync(at(file)),
    /** Runs a script the way `node <script>` does, from a clean start. */
    async run(script: string, ...args: string[]) {
      vi.resetModules();
      process.exitCode = undefined;
      const argv = process.argv;
      process.argv = [argv[0]!, at(script), ...args];
      try {
        return (await import(path.join(repo, script))) as Record<
          string,
          unknown
        >;
      } finally {
        process.argv = argv;
      }
    },
  };
}

/** Collects what a script prints, and keeps it out of the test output. */
export function captureConsole() {
  const lines: string[] = [];
  const add = (...args: unknown[]) => void lines.push(args.join(" "));
  vi.spyOn(console, "log").mockImplementation(add);
  vi.spyOn(console, "error").mockImplementation(add);
  return { text: () => lines.join("\n") };
}

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status });
