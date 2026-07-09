import { useCookie, useRuntimeConfig } from 'nuxt/app';

export function sendToOldSiteVersion() {
  const {
    public: { isGzTheme },
  } = useRuntimeConfig();
  const baseUrl = isGzTheme ? 'https://gorzdrav.org/' : 'https://366.ru/';
  const cookie = useCookie(isGzTheme ? '50gznew' : '50366new', {
    maxAge: 60 * 60 * 24 * 365, // 365 days
    domain: isGzTheme ? '.gorzdrav.org' : '.366.ru',
    path: '/',
  });

  cookie.value = '0';
  setTimeout(() => {
    window.location.href = baseUrl;
  }, 150);
}
