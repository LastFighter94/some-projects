import { NuxtModule, RuntimeConfig } from 'nuxt/schema'
declare module 'nuxt/schema' {
  interface NuxtConfig {
    ["i18n"]?: typeof import("@nuxtjs/i18n").default extends NuxtModule<infer O> ? Partial<O> : Record<string, any>
    ["svgo"]?: typeof import("nuxt-svgo").default extends NuxtModule<infer O> ? Partial<O> : Record<string, any>
    ["pinia"]?: typeof import("@pinia/nuxt").default extends NuxtModule<infer O> ? Partial<O> : Record<string, any>
    ["lazyHydrate"]?: typeof import("nuxt-lazy-hydrate").default extends NuxtModule<infer O> ? Partial<O> : Record<string, any>
    ["multiCache"]?: typeof import("nuxt-multi-cache").default extends NuxtModule<infer O> ? Partial<O> : Record<string, any>
    ["fontMetrics"]?: typeof import("@nuxtjs/fontaine").default extends NuxtModule<infer O> ? Partial<O> : Record<string, any>
    ["devtools"]?: typeof import("@nuxt/devtools").default extends NuxtModule<infer O> ? Partial<O> : Record<string, any>
    ["telemetry"]?: typeof import("@nuxt/telemetry").default extends NuxtModule<infer O> ? Partial<O> : Record<string, any>
    modules?: (undefined | null | false | NuxtModule | string | [NuxtModule | string, Record<string, any>] | ["@nuxtjs/i18n", Exclude<NuxtConfig["i18n"], boolean>] | ["nuxt-svgo", Exclude<NuxtConfig["svgo"], boolean>] | ["@pinia/nuxt", Exclude<NuxtConfig["pinia"], boolean>] | ["nuxt-lazy-hydrate", Exclude<NuxtConfig["lazyHydrate"], boolean>] | ["nuxt-multi-cache", Exclude<NuxtConfig["multiCache"], boolean>] | ["@nuxtjs/fontaine", Exclude<NuxtConfig["fontMetrics"], boolean>] | ["@nuxt/devtools", Exclude<NuxtConfig["devtools"], boolean>] | ["@nuxt/telemetry", Exclude<NuxtConfig["telemetry"], boolean>])[],
  }
  interface RuntimeConfig {
   app: {
      baseURL: string,

      buildAssetsDir: string,

      cdnURL: string,
   },

   apiInternalUrl: string,

   redisHost: string,

   redisPort: string,

   mindboxSecretKey: string,

   multiCache: {
      debug: boolean,

      rootDir: string,

      cdn: {
         cacheControlHeader: string,

         cacheTagHeader: string,
      },

      component: boolean,

      data: boolean,

      route: boolean,

      api: {
         enabled: boolean,

         prefix: string,

         cacheTagInvalidationDelay: number,

         authorizationToken: string,

         authorizationDisabled: boolean,
      },
   },
  }
  interface PublicRuntimeConfig {
   app: string,

   theme: string,

   isDefaultTheme: boolean,

   isGzTheme: boolean,

   isLotTheme: boolean,

   apiMediaUrl: string,

   isCacheEnabled: boolean,

   isTinkoffAuth: boolean,

   jivoSiteCode: string,

   feedBackWidgetId: string,

   mindboxEndpointId: string,

   nuxtRelease: string,

   yandexId: string,

   gtmId: string,

   adsOwnerId: number,

   adsP1: string,

   adsP2: string,

   i18n: {
      baseUrl: string,

      defaultLocale: string,

      defaultDirection: string,

      strategy: string,

      lazy: boolean,

      rootRedirect: any,

      routesNameSeparator: string,

      defaultLocaleRouteNameSuffix: string,

      skipSettingLocaleOnNavigate: boolean,

      differentDomains: boolean,

      trailingSlash: boolean,

      configLocales: Array<any>,

      locales: any,

      detectBrowserLanguage: {
         alwaysRedirect: boolean,

         cookieCrossOrigin: boolean,

         cookieDomain: any,

         cookieKey: string,

         cookieSecure: boolean,

         fallbackLocale: string,

         redirectOn: string,

         useCookie: boolean,
      },

      experimental: {
         localeDetector: string,

         switchLocalePathLinkSSR: boolean,
      },
   },
  }
}
declare module 'vue' {
        interface ComponentCustomProperties {
          $config: RuntimeConfig
        }
      }