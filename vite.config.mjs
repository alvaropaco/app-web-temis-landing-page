import { fileURLToPath } from "node:url";
import tailwind from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwind()],
  esbuild: { jsx: "automatic" },
  build: {
    outDir: "assets/landing",
    emptyOutDir: true,
    rollupOptions: {
      input: fileURLToPath(new URL("./src/main.tsx", import.meta.url)),
      output: {
        entryFileNames: "landing.js",
        assetFileNames: "landing[extname]",
      },
    },
  },
});
