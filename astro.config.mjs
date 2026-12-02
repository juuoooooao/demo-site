// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://demo.momi7.cn",
  output: "static",
  integrations: [sitemap()],
  image: {
    layout: "constrained",
    breakpoints: [480, 800, 1200, 1600],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
