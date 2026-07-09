import type { VueElement } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import { AppLayoutsEnum } from '@/components/layouts/model.ts';
import { loadLayoutMiddleware } from '@/router/middleware/loadLayout.middleware.ts';
import { translate } from '@/utils/i18n.ts';
import { RouterNames, RouterUrls, TitleFn } from '@/router/model.ts';
import { routerUrls as i13nRouteUrls, routes as i13nRoutes } from '@/pages/i13n/router.ts';
import { routerUrls as catalogRouteUrls, routes as catalogRoutes } from '@/pages/catalog/router.ts';
import { routerUrls as administrationRouteUrls, routes as administrationRoutes } from '@/pages/administration/router';
import { routerUrls as seoRouteUrls, routes as seoRoutes } from '@/pages/seo/router';
import { routerUrls as contentRouteUrls, routes as contentRoutes } from '@/pages/content/router';
import { routerUrls as monetizationRouteUrls, routes as monetizationRoutes } from '@/pages/monetization/router';
import { routerUrls as searchRouteUrls, routes as searchRoutes } from '@/pages/search/router';
import { routerUrls as settingsRouteUrls, routes as settingsRoutes } from '@/pages/settings/router';
import { authMiddleware } from '@/router/middleware/auth.middleware.ts';
import LoginPage from '@/pages/login/index.vue';
import RecoveryPage from '@/pages/recovery/index.vue';
import HomePage from '@/pages/main/index.vue';
import LoyaltyRegistration from '@/pages/loyalty-registration/index.vue';
import AccessError from '@/pages/access-error/index.vue';

declare module 'vue-router' {
  interface RouteMeta {
    layout?: AppLayoutsEnum;
    layoutComponent?: VueElement;
    title?: string | TitleFn;
    skipAuth?: boolean; // если true - не проверяем роут на авторизацию пользователя
  }
}

export const routerUrls: RouterUrls = {
  // общие страницы
  [RouterNames.login]: '/login',
  [RouterNames.recovery]: '/recovery',
  [RouterNames.home]: '/',
  [RouterNames.loyaltyRegistration]: '/loyalty-registration',
  [RouterNames.accessError]: '/access-error',

  // Каталог
  ...catalogRouteUrls,
  // Интернационализация
  ...i13nRouteUrls,
  // Администрирование
  ...administrationRouteUrls,
  // SEO
  ...seoRouteUrls,
  // Поиск
  ...searchRouteUrls,
  // Контент
  ...contentRouteUrls,
  // Монетизация
  ...monetizationRouteUrls,
  // Настройки
  ...settingsRouteUrls,
};

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { // Авторизация
      path: routerUrls[RouterNames.login] as string,
      name: RouterNames.login,
      // component: () => import('@/pages/login/index.vue'),
      component: LoginPage,
      meta: {
        layout: AppLayoutsEnum.auth,
        skipAuth: true, // если true - не проверяем роут на авторизацию пользователя
      },
    },
    { // Востановление пароля
      path: routerUrls[RouterNames.recovery] as string,
      name: RouterNames.recovery,
      // component: () => import('@/pages/recovery/index.vue'),
      component: RecoveryPage,
      meta: {
        layout: AppLayoutsEnum.auth,
        skipAuth: true, // если true - не проверяем роут на авторизацию пользователя
      },
    },
    { // Главная
      path: routerUrls[RouterNames.home] as string,
      name: RouterNames.home,
      // component: () => import('@/pages/main/index.vue'),
      component: HomePage,
      meta: {
        title: translate('page.main.title'),
      },
    },
    { // Регистрация в бонусной программе
      path: routerUrls[RouterNames.loyaltyRegistration] as string,
      name: RouterNames.loyaltyRegistration,
      // component: () => import('@/pages/main/index.vue'),
      component: LoyaltyRegistration,
      meta: {
        title: 'Регистрация в бонусной программе',
      },
    },
    { // Страница ошибки доступа
      path: routerUrls[RouterNames.accessError] as string,
      name: RouterNames.accessError,
      component: AccessError,
      meta: {
        title: 'Нет доступа',
        skipAuth: true,
      },
    },

    // Каталог
    ...catalogRoutes,
    // Интернационализация
    ...i13nRoutes,
    // Администрирование
    ...administrationRoutes,
    // Seo
    ...seoRoutes,
    // Поиск
    ...searchRoutes,
    // Контент
    ...contentRoutes,
    // Монетизация
    ...monetizationRoutes,
    // Настройки
    ...settingsRoutes,
  ],
});

router.beforeEach(loadLayoutMiddleware);
router.beforeEach(authMiddleware);

export default router;
