import { defineNuxtPlugin, useCookie } from 'nuxt/app';

export default defineNuxtPlugin(async (nuxtApp) => {
  const uxfbCookie = useCookie('UXFB', {
    maxAge: 60 * 60 * 24 * 91, // 91 days
  });

  if (!uxfbCookie.value) {
    uxfbCookie.value = 'SiteV2';
  }
});
