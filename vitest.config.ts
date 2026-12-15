import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Only run TypeScript sources; compiled tests in dist/ must never be picked up.
    include: ["src/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      // src/index.ts only wires up the stdio transport and is verified by starting the server.
      exclude: ["src/**/*.test.ts", "src/index.ts"],
      reporter: ["text", "lcov"],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
});
