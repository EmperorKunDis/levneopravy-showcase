import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
  base: "./",
  build: {
    outDir: "dist-pages",
    rollupOptions: {
      input: "levneopravy.html",
    },
  },
});
