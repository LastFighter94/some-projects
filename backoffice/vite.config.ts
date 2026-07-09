import { fileURLToPath, URL } from 'node:url';

import { defineConfig, loadEnv } from 'vite';
import svgLoader from 'vite-svg-loader';
import vue from '@vitejs/plugin-vue';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      vue(),
      svgLoader({ svgo: false }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "@/assets/css/fonts.scss";
        @import "@/assets/css/colors.scss";
        @import "@/assets/css/mixins.scss";
       `,
        },
      },
    },
    server: {
      host: '0.0.0.0',
      port: '5173',
      proxy: {
        '/api': {
          target: String(env.FLXMD_INTERNAL_API_URL),
          changeOrigin: true,
          // rewrite: (path) => path.replace(/^\/api/, ''),
        },
        '/admin/': {
          target: String(env.FLXMD_INTERNAL_API_URL),
          changeOrigin: true,
          // rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
  };
});
