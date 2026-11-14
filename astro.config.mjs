import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

const site = "https://alliedalgos.org";

export default defineConfig({
  // Must be the custom domain so canonical URLs and the sitemap are valid.
  site,
  // Serve /about-us/ and /about-us as one canonical URL.
  trailingSlash: "always",

  // Unfinished tools: static HTML redirects (no JavaScript).
  redirects: {
    "/ag": "/under-construction/",
    "/path": "/under-construction/",
  },

  integrations: [
    sitemap({
      filter: (page) => !["/404/", "/ag/", "/path/", "/under-construction/"].includes(new URL(page).pathname),
      serialize(item) {
        const path = new URL(item.url).pathname;
        item.lastmod = new Date().toISOString();
        if (path === "/") {
          item.priority = 1.0;
          item.changefreq = "weekly";
        } else if (["/robot/", "/projects/", "/seasons/"].includes(path)) {
          item.priority = 0.9;
          item.changefreq = "weekly";
        } else {
          item.priority = 0.7;
          item.changefreq = "monthly";
        }
        return item;
      },
    }),
  ],

  vite: { plugins: [tailwindcss()] },
});
