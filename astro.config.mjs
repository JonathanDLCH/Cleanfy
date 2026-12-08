import react from "@astrojs/react";
import cloudflare from "@astrojs/cloudflare";
import { defineConfig } from "astro/config";
import keystatic from "@keystatic/astro";

export default defineConfig({
  site: "https://www.cleanfy.mx",
  base: "/",
  output: "server",
  adapter: cloudflare({
    imageService: "passthrough",
    prerenderEnvironment: "node",
  }),
  session: false,
  integrations: [react(), keystatic()],
});
