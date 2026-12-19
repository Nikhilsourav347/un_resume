import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  base: "/un_resume/",
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("jspdf")) return "pdf-engine";
          if (id.includes("html-to-image")) return "image-export";
          if (id.includes("jszip")) return "zip-export";
        },
      },
    },
  },
});
