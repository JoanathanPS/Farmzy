import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { exclude: ["node_modules/**", process.env.DATABASE_URL ? "" : "**/*.db.test.ts"].filter(Boolean) },
});
