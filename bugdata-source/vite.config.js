import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: "/",
  plugins: [
    TanStackRouterVite({
      target: "react",
      routesDirectory: "./src/routes",
      generatedRouteTree: "./src/routeTree.gen.ts",
      autoCodeSplitting: true,
    }),
    react(),
  ],
  publicDir: path.resolve(root, "../assets"),
  resolve: {
    alias: { "@": path.resolve(root, "src") },
  },
  build: {
    outDir: "dist",
    assetsDir: "bugdata-site-assets",
    emptyOutDir: true,
    sourcemap: false,
  },
});
