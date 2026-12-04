import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  server: { host: "0.0.0.0", port: 5185, strictPort: true, allowedHosts: true },
  preview: { host: "0.0.0.0", port: 5185, strictPort: true, allowedHosts: true },
  plugins: [react(), tailwindcss(), ...(process.env.BUILD_PAGES === "1" ? [] : [viteSingleFile()])],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
