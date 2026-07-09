import { defineNuxtConfig } from 'nuxt/config';
import router from './src/router/routes.ts';
import { extendedTheme, THEME } from './src/shared/lib/theme';
import { NUXT_APPLICATION } from './src/shared/lib/app';

const defaultTheme = THEME.THIRTY_SIX_SIX;
const nuxtApplication = process.env.NUXT_APPLICATION || NUXT_APPLICATION.LOCAL;
const nuxtRelease = process.env.NUXT_RELEASE;
const theme = (process.env.NUXT_THEME || defaultTheme).trim();
const isProduction = process.env.NODE_ENV === 'production';
const isCacheEnabled = isProduction;
const isTinkoffAuth = true;
// const isTinkoffAuth = process.env.NUXT_IS_TINKOFF_AUTH
//   ? process.env.NUXT_IS_TINKOFF_AUTH === 'true'
//   : false;

const yandexId = (() => {
  return isActiveTheme(defaultTheme) ? '100500258' : '100500278';
})();
const gtmId = (() => {
  // 366
  if (isActiveTheme(defaultTheme)) {
    // eslint-disable-next-line default-case
    switch (nuxtApplication) {
      case NUXT_APPLICATION.STAGE:
      case NUXT_APPLICATION.PROD:
      case NUXT_APPLICATION.DEV:
        return 'GTM-5QG9QPS2';
    }

    return '';
  }
  // eslint-disable-next-line default-case
  switch (nuxtApplication) {
    case NUXT_APPLICATION.STAGE:
    case NUXT_APPLICATION.PROD:
    case NUXT_APPLICATION.DEV:
      return 'GTM-NMFLLVMW';
  }

  return '';
})();

const gtmLink = (() => {
  // 366
  if (isActiveTheme(defaultTheme)) {
    // eslint-disable-next-line default-case
    switch (nuxtApplication) {
      case NUXT_APPLICATION.STAGE:
      case NUXT_APPLICATION.PROD:
      case NUXT_APPLICATION.DEV:
        return "'https://gtm.366.ru/gtm.js?id='+i+dl";
    }

    return '';
  }
  // eslint-disable-next-line default-case
  switch (nuxtApplication) {
    case NUXT_APPLICATION.STAGE:
      return "'https://www.gtm.gorzdrav.org/gtm.js?id='+i+dl+ '&gtm_auth=yp_pFinUxR3cAP8wUmadiQ&gtm_preview=env-3&gtm_cookies_win=x'";
    case NUXT_APPLICATION.PROD:
    case NUXT_APPLICATION.DEV:
      return "'https://gtm.gorzdrav.org/gtm.js?id='+i+dl";
  }

  return '';
})();

const alternativeAnalytics = (() => {
  if (nuxtApplication !== NUXT_APPLICATION.STAGE) {
    return '';
  }

  return 'window.plausible = window.plausible || function() { (window.plausible.q = window.plausible.q || []).push(arguments) }';
})();

const mindboxEndpointId = (() => {
  // eslint-disable-next-line default-case
  switch (nuxtApplication) {
    case NUXT_APPLICATION.DEV:
    case NUXT_APPLICATION.STAGE:
      return isActiveTheme(defaultTheme) ? 'dev366.ru' : 'dev.gorzdrav.org';
    case NUXT_APPLICATION.PROD:
      return isActiveTheme(defaultTheme) ? 'www.366.ru' : 'gorzdrav.org';
  }

  return '';
})();

function isActiveTheme(selectedTheme: THEME) {
  return (
    theme === selectedTheme ||
    (theme in extendedTheme && extendedTheme[theme as THEME] === selectedTheme)
  );
}

// https://nuxt.com/docs/api/configuration/nuxt-config
// @ts-ignore
export default defineNuxtConfig({
  // кешируем страницы (и обновляем в фоне раз в 120 секунд)
  // @todo не юзаем стандартный кеш - проблема в том что нельзя ключ кеша завязать на куку
  // routeRules: isCacheEnabled
  //   ? {
  //       '/**': { swr: 120 },
  //     }
  //   : {},
  modules: [
    '@nuxtjs/i18n',
    'nuxt-svgo',
    '@pinia/nuxt',
    'nuxt-lazy-hydrate',
    'nuxt-multi-cache',
    '@nuxtjs/fontaine', // оптимизация шрифтов 123
    [
      '@nuxt-modules/compression',
      {
        algorithm: 'brotliCompress',
      },
    ],
  ],
  multiCache: {
    route: {
      enabled: isCacheEnabled,
    },
    data: {
      enabled: true,
    },
    debug: process.env.NODE_ENV === 'development',
  },
  i18n: {
    vueI18n: './i18n.config.ts',
  },
  // @ts-ignore
  // eslint-disable-next-line
  runtimeConfig: {
    apiInternalUrl: process.env.NUXT_API_INTERNAL_URL,
    redisHost: process.env.REDIS_HOST,
    redisPort: process.env.REDIS_PORT,
    mindboxSecretKey: isActiveTheme(defaultTheme)
      ? 'ZHJMDCZv3KO6F63NAIgr'
      : 'PvLpLRXcvdOGE1IdZ6rn1',
    public: {
      app: nuxtApplication,
      theme, // can be overridden by NUXT_THEME environment variable
      isDefaultTheme: isActiveTheme(defaultTheme),
      isGzTheme: isActiveTheme(THEME.GZ),
      isLotTheme: isActiveTheme(THEME.LOT),
      apiMediaUrl: '/api/v1/multimedia/media/downloadFile',
      isCacheEnabled,
      isTinkoffAuth,
      jivoSiteCode: isActiveTheme(defaultTheme) ? '6efvfXD3A0' : 'wEVT6EUrMR',
      feedBackWidgetId: '5cc03e3b9d3b1710b611b1c4',
      mindboxEndpointId,
      nuxtRelease,
      yandexId,
      gtmId,
      adsOwnerId: 12392049,
      adsP1: isActiveTheme(defaultTheme) ? 'dboul' : 'dbpbx',
      adsP2: 'jofc',
    },
  },
  svgo: {
    global: false,
    autoImportPath: false,
  },
  app: {
    head: {
      title: isActiveTheme(defaultTheme) ? 'Аптека 36,6' : 'Аптека Горздрав',
      link: [
        {
          rel: 'icon',
          type: 'image/x-icon',
          media: 'all',
          href: `/favicon/${theme}/favicon.ico`,
        },
        {
          rel: 'icon',
          type: 'image/png',
          media: 'all',
          href: `/favicon/${theme}/favicon-32x32.png`,
          sizes: '32x32',
        },
        {
          rel: 'icon',
          type: 'image/png',
          media: 'all',
          href: `/favicon/${theme}/favicon-16x16.png`,
          sizes: '16x16',
        },
        {
          rel: 'apple-touch-icon',
          sizes: '60x60',
          href: `/favicon/${theme}/apple-touch-icon-60x60.png`,
        },
        {
          rel: 'apple-touch-icon',
          sizes: '76x76',
          href: `/favicon/${theme}/apple-touch-icon-76x76.png`,
        },
        {
          rel: 'apple-touch-icon',
          sizes: '120x120',
          href: `/favicon/${theme}/apple-touch-icon-120x120.png`,
        },
        {
          rel: 'apple-touch-icon',
          sizes: '152x152',
          href: `/favicon/${theme}/apple-touch-icon-152x152.png`,
        },
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: `/favicon/${theme}/apple-touch-icon-180x180.png`,
        },
      ],
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width , initial-scale=1, maximum-scale=1',
        },
        { name: 'og:locale', content: 'ru_RU' },
        { name: 'og:type', content: 'website' },
        {
          name: 'og:site_name',
          content: `Аптека ${theme === THEME.GZ ? 'Горздрав' : '36.6'}`,
        },
        {
          name: 'robots',
          content: 'index,follow',
        },
      ],
      script: [
        {
          hid: 'ya-context',
          innerHTML: 'window.yaContextCb = window.yaContextCb || []',
          type: 'text/javascript',
        },
        {
          hid: 'ya-ads',
          src: 'https://yandex.ru/ads/system/context.js',
          async: true,
        },
        gtmId
          ? {
              innerHTML: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=${gtmLink};f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');
          `,
            }
          : {},

        yandexId
          ? {
              innerHTML: `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){
              (m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {
              if (document.scripts[j].src === r) { return; }}
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
              (window, document,'script','https://mc.yandex.ru/metrika/tag.js', 'ym');
              ym(${yandexId}, 'init', {webvisor:true, clickmap:true, ecommerce:"dataLayer", accurateTrackBounce:true, trackLinks:true});
              `,
            }
          : {},

        alternativeAnalytics
          ? {
              src: 'https://flex-stage-plausible.366.ru/js/script.file-downloads.hash.outbound-links.pageview-props.revenue.tagged-events.js',
              async: true,
            }
          : {},
        alternativeAnalytics
          ? {
              innerHTML: alternativeAnalytics,
            }
          : {},
      ],
    },
  },
  hooks: {
    'pages:extend': router,
    // убираем все prefetch / preflight для js файлов
    'build:manifest': (manifest) => {
      // eslint-disable-next-line guard-for-in,no-restricted-syntax
      for (const key in manifest) {
        manifest[key].dynamicImports = [];

        const file = manifest[key];
        if (file.assets) {
          file.assets = file.assets.filter(
            (assetName) => !/.+\.(gif|jpe?g|png|svg)$/.test(assetName),
          );
        }
      }
    },
  },
  devtools: { enabled: true },
  srcDir: 'src/',
  // imports: { autoImport: false },
  plugins: [
    { src: '~/plugins/opensearch.logging.server.ts', mode: 'server' },
    { src: '~/plugins/error-handler.ts', mode: 'server' },
    { src: '~/plugins/city.ts', mode: 'server' },
    { src: '~/plugins/uxfeedback.ts', mode: 'server' },
    { src: '~/plugins/server-fix-cache-routes.ts', mode: 'server' },
    { src: '~/plugins/jivochat.ts', mode: 'client' },
    { src: '~/plugins/feedback-client.ts', mode: 'client' },
    { src: '~/plugins/mindbox.ts', mode: 'client' },
    { src: '~/plugins/dadata.ts', mode: 'client' },
    { src: '~/plugins/router-change.ts', mode: 'client' },
    { src: '~/plugins/vuelidate.ts', mode: 'client' },
  ],
  css: [`~/assets/css/main.${theme}.scss`, `~/assets/css/main.scss`],
  vite: {
    build: {
      // @todo если сделать false тогда весь css сайта превращается в 1 css файл
      cssCodeSplit: true,
      // rollupOptions: {
      //   // таким образом собираем все js файлы используемые на странице - в 1 chunk
      //   output: {
      //     // target ~250KB per chunk in an ideal world
      //     experimentalMinChunkSize: 250 * 1024,
      //     entryFileNames: '[name].js',
      //     chunkFileNames: '[name].js',
      //   },
      // },
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "~/assets/css/_colors.${theme}.scss" as *;
            @use "~/assets/css/_fonts.scss" as *;
            @use "~/assets/css/_media.scss" as *;
            @use "~/assets/css/_mixins.scss" as *;`,
        },
      },
    },
  },
  nitro: {
    // это апи для локального теста (когда юзаем npm run start)
    // routeRules: {
    //   '/api/**': {
    //     proxy: { to: `${process.env.NUXT_API_INTERNAL_URL}/api/**` },
    //     // proxy: { to: `https://flex-stage-client-gateway.366.ru/api/**` },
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
