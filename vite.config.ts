import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { pages } from "./scripts/pages";

export default defineConfig({
  base: "/",
  plugins: [react(), pages()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
