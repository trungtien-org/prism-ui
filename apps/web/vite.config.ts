import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/",
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/@base-ui")) return "vendor-base-ui";
          if (id.includes("node_modules/react")) return "vendor-react";
          if (id.includes("packages/ui/dist") || id.includes("packages/ui/src")) {
            return "prism-ui-kit";
          }
        },
      },
    },
  },
  server: {
    port: 5175,
    strictPort: false,
  },
});
