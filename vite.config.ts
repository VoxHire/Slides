import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// One self-contained dist/index.html: opens from disk, easy to share.
export default defineConfig({ plugins: [react(), viteSingleFile()] });
