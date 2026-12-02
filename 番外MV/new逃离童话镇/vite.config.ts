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
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  // 预览：监听 0.0.0.0，放行预览域名（仓库内配置补充，原 zip 无此段）
  server: { host: "0.0.0.0", port: 5181, strictPort: true, allowedHosts: true },
  preview: { host: "0.0.0.0", port: 5181, strictPort: true, allowedHosts: true },
});
