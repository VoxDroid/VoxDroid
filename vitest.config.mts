import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./", import.meta.url)) },
  },
  test: {
    environment: "node",
    globals: true,
    include: ["tests/unit/**/*.test.{ts,tsx}"],
    setupFiles: ["tests/unit/support/setup.ts"],
    unstubEnvs: true,
    unstubGlobals: true,
    restoreMocks: true,
    // Some tests draw whole images, which takes a while on a small CI machine.
    testTimeout: 60_000,
    coverage: {
      provider: "v8",
      // Everything that runs: the site, and the scripts that write its data and the README art.
      include: [
        "{app,components,content,editions,lib,scripts}/**/*.{ts,tsx,mts,mjs,js}",
        "{proxy,next.config}.ts",
      ],
      exclude: ["**/*.d.mts"],
      reporter: ["text", "html"],
      thresholds: { 100: true },
    },
  },
});
