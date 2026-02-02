import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // For GitHub Pages: set to repo name if deploying to username.github.io/repo-name
  // Leave as "/" for custom domain or username.github.io root
  base: process.env.VITE_BASE_URL || "/",
  build: {
    outDir: "dist",
  },
});
