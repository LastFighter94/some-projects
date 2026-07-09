import { RouteRecordRaw } from 'vue-router';
import { Roles, RouterNames, RouterUrls, CREATE_MODE } from '@/router/model.ts';

import ContentArticlesPage from '@/pages/content/articles/index/index.vue';
import ContentArticlesItem from '@/pages/content/articles/item/index.vue';
import ContentNewsPage from '@/pages/content/news/index/index.vue';
import ContentNewsItem from '@/pages/content/news/item/index.vue';
import ContentPromotionsPage from '@/pages/content/promotions/index/index.vue';
import ContentPromotionsItem from '@/pages/content/promotions/item/index.vue';
import ContentBannersPage from '@/pages/content/banners/index/index.vue';
import ContentBannersItem from '@/pages/content/banners/item/index.vue';
import ContentSlotsPage from '@/pages/content/slots/index/index.vue';
import ContentSlotsItem from '@/pages/content/slots/item/index.vue';
import ContentPlacementTabsPage from '@/pages/content/placement-tabs/index/index.vue';
import ContentPlacementTabsItem from '@/pages/content/placement-tabs/item/index.vue';
import ContentProductCollectionsPage from '@/pages/content/product-collections/index/index.vue';
import ContentProductCollectionsItem from '@/pages/content/product-collections/item/index.vue';
import { translate } from '@/utils/i18n';

export const routerUrls: RouterUrls = {
  [RouterNames.contentArticles]: '/content/articles',
  [RouterNames.contentArticlesItem]: '/content/articles/:id',
  [RouterNames.contentNews]: '/content/news',
  [RouterNames.contentNewsItem]: '/content/news/:id',
  [RouterNames.contentPromotions]: '/content/promotions',
  [RouterNames.contentPromotionsItem]: '/content/promotions/:id',
  [RouterNames.bannerManagement]: '/content/banners-management',
  [RouterNames.contentSlots]: '/content/slots',
  [RouterNames.contentSlotsItem]: '/content/slots/:id',
  [RouterNames.contentBanners]: '/content/banners',
  [RouterNames.contentBannersItem]: '/content/banners/:id',
  [RouterNames.contentPlacementTabs]: '/content/placement-tabs',
  [RouterNames.contentPlacementTabsItem]: '/content/placement-tabs/:id',
  [RouterNames.contentProductCollections]: '/content/product-collections',
  [RouterNames.contentProductCollectionsItem]: '/content/product-collections/:id',
};

export const routes: Array<RouteRecordRaw> = [
  { // Контент - статьи
    path: routerUrls[RouterNames.contentArticles] as string,
    name: RouterNames.contentArticles,
    // component: () => import('@/pages/content/articles/index/index.vue'),
    component: ContentArticlesPage,
    meta: {
      title: translate('page.articles.currentBreadcrumbs'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Контент - статьи - Создание и Редактирование
    path: routerUrls[RouterNames.contentArticlesItem] as string,
    name: RouterNames.contentArticlesItem,
    // component: () => import('@/pages/content/articles/item/index.vue'),
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.articles-item.createTitle') : translate('page.articles-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    component: ContentArticlesItem,
  },
  { // Контент - новости
    path: routerUrls[RouterNames.contentNews] as string,
    name: RouterNames.contentNews,
    // component: () => import('@/pages/content/news/index/index.vue'),
    component: ContentNewsPage,
    meta: {
      title: translate('page.news.currentBreadcrumbs'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Контент - новости - Создание и Редактирование
    path: routerUrls[RouterNames.contentNewsItem] as string,
    name: RouterNames.contentNewsItem,
    // component: () => import('@/pages/content/news/item/index.vue'),
    component: ContentNewsItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.news-item.createTitle') : translate('page.news-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Контент - акции
    path: routerUrls[RouterNames.contentPromotions] as string,
    name: RouterNames.contentPromotions,
    // component: () => import('@/pages/content/promotions/index/index.vue'),
    component: ContentPromotionsPage,
    meta: {
      title: translate('page.promotions.currentBreadcrumbs'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Контент - акции - Создание и Редактирование
    path: routerUrls[RouterNames.contentPromotionsItem] as string,
    name: RouterNames.contentPromotionsItem,
    // component: () => import('@/pages/content/promotions/item/index.vue'),
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.promotions-item.createTitle') : translate('page.promotions-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    component: ContentPromotionsItem,
  },
  { // Контент - Управление баннерами
    path: routerUrls[RouterNames.bannerManagement] as string,
    name: RouterNames.bannerManagement,
    // component: () => import('@/pages/content/articles/item/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    component: ContentBannersPage,
  },
  { // Контент - Баннеры
    path: routerUrls[RouterNames.contentBanners] as string,
    name: RouterNames.contentBanners,
    // component: () => import('@/pages/content/banners/item/index.vue'),
    meta: {
      title: translate('page.banners.currentBreadcrumbs'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    component: ContentBannersPage,
  },
  { // Контент - Баннеры - Создание и Редактирование
    path: routerUrls[RouterNames.contentBannersItem] as string,
    name: RouterNames.contentBannersItem,
    // component: () => import('@/pages/content/banners/item/index.vue'),
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.banners-item.addingBreadcrumbs') : translate('page.banners-item.editBreadcrumbs');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    component: ContentBannersItem,
  },
  { // Контент - Слоты
    path: routerUrls[RouterNames.contentSlots] as string,
    name: RouterNames.contentSlots,
    // component: () => import('@/pages/content/slots/item/index.vue'),
    component: ContentSlotsPage,
    meta: {
      title: translate('page.slots.currentBreadcrumbs'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Контент - Слоты - Создание и Редактирование
    path: routerUrls[RouterNames.contentSlotsItem] as string,
    name: RouterNames.contentSlotsItem,
    // component: () => import('@/pages/content/slots/item/index.vue'),
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.slots-item.createTitle') : translate('page.slots-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    component: ContentSlotsItem,
  },
  { // Контент - Рекламные размещения
    path: routerUrls[RouterNames.contentPlacementTabs] as string,
    name: RouterNames.contentPlacementTabs,
    // component: () => import('@/pages/content/placement-tabs/item/index.vue'),
    component: ContentPlacementTabsPage,
    meta: {
      title: translate('page.placement-tabs.currentBreadcrumbs'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Контент - Рекламные размещения - Создание и Редактирование
    path: routerUrls[RouterNames.contentPlacementTabsItem] as string,
    name: RouterNames.contentPlacementTabsItem,
    // component: () => import('@/pages/content/placement-tabs/item/index.vue'),
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.placement-tabs-item.createTitle') : translate('page.placement-tabs-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    component: ContentPlacementTabsItem,
  },
  { // Контент - Группы товаров
    path: routerUrls[RouterNames.contentProductCollections] as string,
    name: RouterNames.contentProductCollections,
    // component: () => import('@/pages/content/product-collections/item/index.vue'),
    component: ContentProductCollectionsPage,
    meta: {
      title: translate('page.product-collections.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Контент - Группы товаров - Создание и Редактирование
    path: routerUrls[RouterNames.contentProductCollectionsItem] as string,
    name: RouterNames.contentProductCollectionsItem,
    // component: () => import('@/pages/content/product-collections/item/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.product-collections-item.addingBreadcrumbs') : translate('page.product-collections-item.editBreadcrumbs');
      },
    },
    component: ContentProductCollectionsItem,
  },
];
