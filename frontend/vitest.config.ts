import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import SonarReporter from "vitest-sonar-reporter";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    reporters: [
      "default",
      new SonarReporter({
        outputFile: "test-report-frontend.xml",
        onWritePath: (path) => `frontend/${path}`,
      }),
    ],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov", "clover"],
      reportsDirectory: "./coverage",
      exclude: [
        "node_modules/",
        "src/test/",
        "src/data/mock.ts",
        "src/i18n/",
        "src/lib/observability.ts",
        "**/*.d.ts",
        "**/*.config.*",
        "**/snapshot*",
      ],
    },
  },
});
