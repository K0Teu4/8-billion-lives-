import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({ plugins: [react()], base: process.env.GITHUB_ACTIONS ? "/8-billion-lives-/" : "/", test: { environment: "node" } });