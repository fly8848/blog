import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import pagefind from "astro-pagefind";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
// The site is served from a project page: https://fly8848.github.io/blog/.
// If you move to a custom domain, change `site` and set `base: "/"`.
export default defineConfig({
  site: "https://fly8848.github.io",
  base: "/blog/",
  integrations: [sitemap(), mdx(), pagefind()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      theme: "css-variables",
    },
  },
});
