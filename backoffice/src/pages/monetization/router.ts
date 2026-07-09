import { RouteRecordRaw } from 'vue-router';
import { CREATE_MODE, Roles, RouterNames, RouterUrls } from '@/router/model.ts';
import { translate } from '@/utils/i18n.ts';

import MonetizationSearchHintPage from '@/pages/monetization/search-hint/index/index.vue';
import MonetizationSearchHintItem from '@/pages/monetization/search-hint/item/index.vue';
import MonetizationSearchQueryPage from '@/pages/monetization/search-query/index/index.vue';
import MonetizationSearchQueryItem from '@/pages/monetization/search-query/item/index.vue';
import MonetizationTopCategoryProductPage from '@/pages/monetization/top-category-product/index/index.vue';
import MonetizationTopCategoryProductItem from '@/pages/monetization/top-category-product/item/index.vue';
import MonetizationProductCardProtectionPage from '@/pages/monetization/product-card-protection/index/index.vue';
import MonetizationProductCardProtectionItem from '@/pages/monetization/product-card-protection/item/index.vue';

export const routerUrls: RouterUrls = {
  [RouterNames.monetization]: '/monetization',
  [RouterNames.monetizationSearchHint]: '/monetization/search-hint',
  [RouterNames.monetizationSearchHintItem]: '/monetization/search-hint/:id',
  [RouterNames.monetizationSearchQuery]: '/monetization/search-query',
  [RouterNames.monetizationSearchQueryItem]: '/monetization/search-query/:id',
  [RouterNames.monetizationTopCategoryProduct]: '/monetization/top-category-product',
  [RouterNames.monetizationTopCategoryProductItem]: '/monetization/top-category-product/:id',
  [RouterNames.monetizationProductCardProtection]: '/monetization/product-card-protection',
  [RouterNames.monetizationProductCardProtectionItem]: '/monetization/product-card-protection/:id',
};

export const routes: Array<RouteRecordRaw> = [
  { // Монетизация - Подсказки на поиске
    path: routerUrls[RouterNames.monetizationSearchHint] as string,
    name: RouterNames.monetizationSearchHint,
    meta: {
      title: translate('page.search-hint.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/monetization/search-hint/index/index.vue'),
    component: MonetizationSearchHintPage,
  },
  { // Монетизация - Подсказки на поиске - Создание и Редактирование
    path: routerUrls[RouterNames.monetizationSearchHintItem] as string,
    name: RouterNames.monetizationSearchHintItem,
    // component: () => import('@/pages/monetization/search-hint/item/index.vue'),
    component: MonetizationSearchHintItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.search-hint-item.createTitle') : translate('page.search-hint-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Монетизация - Поисковые запросы
    path: routerUrls[RouterNames.monetizationSearchQuery] as string,
    name: RouterNames.monetizationSearchQuery,
    meta: {
      title: translate('page.search-query.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/monetization/search-query/index/index.vue'),
    component: MonetizationSearchQueryPage,
  },
  { // Монетизация - Поисковые запросы - Создание и Редактирование
    path: routerUrls[RouterNames.monetizationSearchQueryItem] as string,
    name: RouterNames.monetizationSearchQueryItem,
    // component: () => import('@/pages/monetization/search-query/item/index.vue'),
    component: MonetizationSearchQueryItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.search-query-item.createTitle') : translate('page.search-query-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Монетизация - Топ товаров в категории
    path: routerUrls[RouterNames.monetizationTopCategoryProduct] as string,
    name: RouterNames.monetizationTopCategoryProduct,
    meta: {
      title: translate('page.top-category-product.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/monetization/top-category-product/index/index.vue'),
    component: MonetizationTopCategoryProductPage,
  },
  { // Монетизация - Топ товаров в категории - Создание и Редактирование
    path: routerUrls[RouterNames.monetizationTopCategoryProductItem] as string,
    name: RouterNames.monetizationTopCategoryProductItem,
    // component: () => import('@/pages/monetization/top-category-product/item/index.vue'),
    component: MonetizationTopCategoryProductItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.top-category-product-item.createTitle') : translate('page.top-category-product-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Монетизация - Топ товаров в категории
    path: routerUrls[RouterNames.monetizationProductCardProtection] as string,
    name: RouterNames.monetizationProductCardProtection,
    meta: {
      title: translate('page.product-card-protection.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/monetization/product-card-protection/index/index.vue'),
    component: MonetizationProductCardProtectionPage,
  },
  { // Монетизация - Топ товаров в категории - Создание и Редактирование
    path: routerUrls[RouterNames.monetizationProductCardProtectionItem] as string,
    name: RouterNames.monetizationProductCardProtectionItem,
    // component: () => import('@/pages/monetization/product-card-protection/item/index.vue'),
    component: MonetizationProductCardProtectionItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.product-card-protection-item.createTitle') : translate('page.product-card-protection-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
];
