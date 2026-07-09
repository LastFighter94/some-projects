// по этому обсуждению поправляем https://github.com/dulnan/nuxt-multi-cache/issues/39
import { getRequestURL } from 'h3';

export default defineNuxtPlugin((nuxtApp) => {
  if (nuxtApp.ssrContext === undefined) return;

  // https://github.com/nuxt/nuxt/issues/26071
  const url = getRequestURL(nuxtApp.ssrContext.event);
  url.searchParams.forEach((_value, key) => url.searchParams.delete(key));

  if (url.pathname === '/__nuxt_error') {
    return;
  }

  nuxtApp.payload.path = url.pathname;
});
