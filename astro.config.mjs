// @ts-check
import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  site: "https://www.arnelimperial.com", // Update later
  output: "static",
  integrations: [sitemap(), mdx()],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {}, // Optional if you add SCSS later for customizations
      },
    },
    logLevel: 'info' // quick debug (temporary)
  },
});
