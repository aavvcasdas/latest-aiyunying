import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.dirname(fileURLToPath(import.meta.url));
export default defineConfig({root,plugins:[react()],resolve:{alias:{"@":path.join(root,"src")}},server:{host:"0.0.0.0",port:5180,allowedHosts:true},build:{outDir:"/tmp/escape-export-dist",emptyOutDir:true}});
