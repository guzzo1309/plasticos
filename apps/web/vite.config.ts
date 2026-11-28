import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const webReact = fileURLToPath(new URL("./node_modules/react", import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Keep react-dom and app components on the same React instance in the Bun workspace.
    alias: [
      { find: /^react$/, replacement: webReact },
      { find: /^react\/(.+)$/, replacement: `${webReact}/$1` },
    ],
  },
  server: {
    port: 5173,
    proxy: { "/api": "http://localhost:3002" },
  },
});
