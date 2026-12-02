// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://nordformprecision.example",
  output: "static",
  image: {
    layout: "constrained",
    breakpoints: [480, 800, 1200, 1600],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
