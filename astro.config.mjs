import react from "@astrojs/react";
import node from "@astrojs/node";
import { defineConfig } from "astro/config";
import keystatic from "@keystatic/astro";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

export default defineConfig({
  site: isGitHubPages ? "https://jonathandlch.github.io" : "https://www.cleanfy.mx",
  base: isGitHubPages ? "/Cleanfy" : "/",
  output: "server",
  adapter: node({ mode: "standalone" }),
  integrations: [react(), keystatic()],
});
