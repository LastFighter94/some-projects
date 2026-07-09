import { defineNuxtPlugin, useRoute } from 'nuxt/app';
// import { watch } from 'vue';
import { useRouter } from 'vue-router';
import { useBreadCrumbsStore } from '~/entities/breadCrumbStore/store.ts';
import { routerName } from '~/router';
import { getBreadCrumbs } from '~/router/router.ts';

// Все SPA переходы между страницами отправляем в аналитику
export default defineNuxtPlugin(() => {
  const route = useRoute();
  const router = useRouter();

  // const emitEvent = (
  //   to: RouteLocationNormalized,
  //   from: RouteLocationNormalized | null,
  // ) => {
  //   console.log('Перешли:', {
  //     to: to.fullPath,
  //     from: from?.fullPath ?? '(первый заход)',
  //   });
  //   console.log(to, from);
  // };

  // учитываем изменение маршрутов (в том числе при загрузке страницы напрямую)
  // watch(
  //   () => route.fullPath,
  //   (to, from) => {
  //     setTimeout(() => {
  //       emitEvent(route, {
  //         ...route,
  //         fullPath: from ?? '',
  //       } as RouteLocationNormalized);
  //     }, 400);
  //   },
  // );

  // логика перед переходом
  router.beforeEach((to) => {
    // здесь мы при желании можем воткнуть логику useBreadCrumbsStore().setBreadCrumbsArr() - на те компоненты, где непонятная логика breadCrumbs
    setTimeout(() => {
      let breadCrumbsArr = [];

      if (route.name && typeof route.name === 'string') {
        // на страницах категорий данные для отображения хлебных крошек мы получаем с сервера
        if (route.name === routerName.CATALOG_BY_CATEGORY) {
          return;
        }

        if (route.name === routerName.ARTICLE_SUBVISION) {
          return;
        }

        if (route.name === routerName.BLOG) {
          return;
        }

        breadCrumbsArr = getBreadCrumbs(to);
        useBreadCrumbsStore().setBreadCrumbsArr(breadCrumbsArr);
      }
    }, 400);
  });
  // без таймера не отрабатывало

  // учитываем изменение query параметров
  // router.afterEach(
  //   (to: RouteLocationNormalized, from: RouteLocationNormalized) => {
  //     if (to.path === from.path && to.fullPath !== from.fullPath) {
  //       setTimeout(() => {
  //         emitEvent(to, from);
  //       }, 400);
  //     }
  //   },
  // );
});
