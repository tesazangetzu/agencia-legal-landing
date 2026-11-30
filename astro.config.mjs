import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://lexb.example", // PLACEHOLDER — reemplazar antes de producción
  output: "static",
  integrations: [
    sitemap({
      filter: (page) => !page.replace(/\/$/, "").endsWith("/404"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
