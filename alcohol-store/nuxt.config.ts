import type { NuxtPage } from '@nuxt/schema';
import router from './src/router/router';

const nuxtRelease = process.env.NUXT_RELEASE;

// https://nuxt.com/docs/api/configuration/nuxt-config
// @ts-ignore
export default defineNuxtConfig({
  // compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  modules: [
    '@pinia/nuxt',
    '@nuxtjs/device',
    '@nuxtjs/fontaine',
    [
      '@nuxt-modules/compression',
      {
        algorithm: 'brotliCompress',
      },
    ],
  ],

  // @ts-ignore
  // i18n: {
  //   vueI18n: './i18n.config.ts',
  // },
  // @ts-ignore
  typescript: {
    typeCheck: true,
  },
  devServer: {
    host: '0.0.0.0',
  },
  srcDir: 'src/',
  plugins: [
    { src: '~/plugins/city.ts', mode: 'server' },
    { src: '~/plugins/error-handler.ts', mode: 'server' },
  ],
  hooks: {
    // eslint-disable-next-line func-names
    'pages:extend': function (pages: NuxtPage[]) {
      router(pages);
    },
  },
  // @ts-ignore
  // eslint-disable-next-line
  runtimeConfig: {
    someEnvVar: process.env.SOME_ENV_VAR,
    public: {
      apiMediaUrl: '/api/v1/multimedia/media/downloadFile',
      nuxtRelease,
    },
  },
  css: [`~/assets/css/main.scss`, 'vue-yandex-maps/css'],
  vite: {
    build: {
      // если сделать false тогда весь css сайта превращается в 1 css файл
      cssCodeSplit: true,
      rollupOptions: {
        // таким образом собираем все js файлы используемые на странице - в 1 chunk
        output: {
          // target ~250KB per chunk in an ideal world
          experimentalMinChunkSize: 250 * 1024,

          manualChunks: (id: string) => {
            function getPageChunk(pageUrl: string) {
              if (pageUrl.includes('src/pages')) {
                const parts = pageUrl.split('/');
                const folderIndex = parts.indexOf('pages');
                if (folderIndex + 2 < parts.length) {
                  const pageGroup = parts[folderIndex + 1];
                  return `chunk-pg-${pageGroup}`;
                }
                return 'chunk-pg-misc';
              }
              return undefined; // Явное возвращение значения, чтобы ESLint не ругался
            }

            // need to avoid touching non-entrypoint files, otherwise it breaks bundling
            // because imports aren't idempotent
            if (
              !id.includes('node_modules') &&
              !id.startsWith('virtual:') &&
              !id.includes('src') &&
              !id.includes('assets')
            ) {
              // merge pages/foo/* as chunk-pg-foo, pages/bar/* as chunk-pg-bar, etc.
              // then merge pages/* (ie no subfolder) into chunk-pg-misc
              if (id.includes('src/pages')) {
                return getPageChunk(id);
              }
            }

            return undefined;
          },
        },
      },
    },
    optimizeDeps: {
      include: ['form-data', 'axios'],
    },
    ssr: {
      noExternal: ['form-data', 'axios', 'vue-yandex-maps'],
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "~/assets/css/_colors.scss" as *;
            @use "~/assets/css/_fonts.scss" as *;
            @use "~/assets/css/_media.scss" as *;
            @use "~/assets/css/_mixins.scss" as *;`,
        },
      },
      devSourcemap: false,
    },
  },
  //
  nitro: {
    // это апи для локального теста (когда юзаем npm run start)
    // routeRules: {
    //   '/api/': {
    //     proxy: { to: `${process.env.NUXT_API_INTERNAL_URL}/api/},
    //     // proxy: { to:https://flex-stage-client-gateway.366.ru/api/**},
    //   },
    // },
    devProxy: {
      '/api': {
        target: `${process.env.NUXT_API_INTERNAL_URL}/api`,
        changeOrigin: true,
        // rewrite: (path: string) => path.replace(/^\/api/, ''),
      },
    },
  },
});
