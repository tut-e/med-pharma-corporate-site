import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        products: resolve(import.meta.dirname, "products.html"),
        news: resolve(import.meta.dirname, "news.html"),
        contact: resolve(import.meta.dirname, "careers.html"),
        about: resolve(import.meta.dirname, "about.html"),
      },
    },
  },
});
