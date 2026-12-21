import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["**/*.test.{ts,tsx}"],
    exclude: ["node_modules", ".next", "tests/e2e/**"],
    css: false,
    coverage: {
      provider: "v8",
      include: ["app/**", "components/**", "lib/**", "hooks/**", "content/**"],
      exclude: ["**/*.test.{ts,tsx}", "app/**/layout.tsx"],
      reporter: ["text", "html"],
    },
  },
});
