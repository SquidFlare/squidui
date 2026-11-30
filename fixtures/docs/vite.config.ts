import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";

const cliManifest = JSON.parse(readFileSync(new URL("../../packages/cli/package.json", import.meta.url), "utf8")) as { version: string };

export default defineConfig({
  define: { __SQUIDUI_VERSION__: JSON.stringify(cliManifest.version) },
  plugins: [react(), tailwindcss()]
});
