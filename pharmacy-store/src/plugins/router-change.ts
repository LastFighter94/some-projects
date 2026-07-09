import { defineNuxtPlugin, useRoute } from 'nuxt/app';
import { watch } from 'vue';
import { useRouter } from 'vue-router';
import { gtmEvent } from '@/features/analytics/gtm';

// Все SPA переходы между страницами отправляем в аналитику
export default defineNuxtPlugin((nuxtApp) => {
  const route = useRoute();
  const router = useRouter();

  const emitEvent = (toUrl: string, fromUrl: string) => {
    gtmEvent.changePage(
      window.location.href,
      toUrl,
      window.location.search,
      document.title,
      `${window.location.origin}${fromUrl}`,
    );
  };

  // учитываем изменение просто маршрутов
  watch(
    () => route.path,
    (toUrl, fromUrl) => {
      setTimeout(() => {
        emitEvent(toUrl, fromUrl);
      }, 400);
    },
  );

  router.beforeEach(() => {
    gtmEvent.resetIsPageViewSended();
  });

  // так же учитываем изменение query параметров
  router.afterEach((to, from) => {
    if (to.path === from.path && to.fullPath !== from.fullPath) {
      setTimeout(() => {
        emitEvent(to.fullPath, from.fullPath);
      }, 400);
    }
  });

  // при загрузке страницы так же нужно отправлять
  setTimeout(() => {
    const referrer =
      document.referrer === window.location.href ? '' : document.referrer;

    gtmEvent.changePage(
      window.location.href,
      window.location.pathname,
      window.location.search,
      document.title,
      referrer,
    );
  }, 150);
});
