import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const proxyTarget = (env.VITE_API_PROXY_TARGET || "").trim();
  const useProxy = /^https?:\/\//i.test(proxyTarget);

  return {
    server: {
      proxy: useProxy
        ? {
            "/api": {
              target: proxyTarget,
              changeOrigin: true,
              secure: false,
            },
          }
        : undefined,
    },
    plugins: [
      react(),
      tailwindcss(),
      visualizer({ open: false, gzipSize: true, brotliSize: true }),
    ],
    resolve: {
      alias: {
        "@/app": path.resolve(__dirname, "src/app"),
        "@/pages": path.resolve(__dirname, "src/pages"),
        "@/widgets": path.resolve(__dirname, "src/widgets"),
        "@/features": path.resolve(__dirname, "src/features"),
        "@/entities": path.resolve(__dirname, "src/entities"),
        "@/shared": path.resolve(__dirname, "src/shared"),
        "@/assets": path.resolve(__dirname, "src/assets"),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ["react", "react-dom", "react-router-dom"],
            ag: ["ag-grid-community", "ag-grid-react"],
            tanstack: ["@tanstack/react-query"],
          },
        },
      },
    },
  };
});
