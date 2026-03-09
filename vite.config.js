import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  appType: "spa", // ✅ Ensures index.html serves all routes
  build: {
    outDir: "dist",
  },
  server: {
    port: 5173,
  },
});
