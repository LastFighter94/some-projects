import { RouteRecordRaw } from 'vue-router';
import { CREATE_MODE, RouterNames, RouterUrls } from '@/router/model.ts';
import { translate } from '@/utils/i18n.ts';

import SeoFiltersPage from '@/pages/seo/filters/index/index.vue';
import SeoFiltersItem from '@/pages/seo/filters/item/index.vue';
import SeoTemplatesPage from '@/pages/seo/templates/index/index.vue';
import SeoTemplatesItem from '@/pages/seo/templates/item/index.vue';

export const routerUrls: RouterUrls = {
  [RouterNames.seo]: '/seo',
  [RouterNames.seoFilters]: '/seo/filters',
  [RouterNames.seoFiltersItem]: '/seo/filters/:id',
  [RouterNames.seoTemplates]: '/seo/templates',
  [RouterNames.seoTemplatesItem]: '/seo/templates/:id',
};

export const routes: Array<RouteRecordRaw> = [
  { // SEO - SEO фильтры
    path: routerUrls[RouterNames.seoFilters] as string,
    name: RouterNames.seoFilters,
    meta: {
      title: translate('page.filters.title'),
    },
    // component: () => import('@/pages/seo/filters/index/index.vue'),
    component: SeoFiltersPage,
  },
  { // SEO - SEO фильтры - Создание и Редактирование
    path: routerUrls[RouterNames.seoFiltersItem] as string,
    name: RouterNames.seoFiltersItem,
    // component: () => import('@/pages/seo/filters/item/index.vue'),
    component: SeoFiltersItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.filters-item.createTitle') : translate('page.filters-item.editTitle');
      },
    },
  },
  { // SEO - SEO шаблоны
    path: routerUrls[RouterNames.seoTemplates] as string,
    name: RouterNames.seoTemplates,
    meta: {
      title: translate('page.templates.title'),
    },
    // component: () => import('@/pages/seo/templates/index/index.vue'),
    component: SeoTemplatesPage,
  },
  { // SEO - SEO шаблоны - Создание и Редактирование
    path: routerUrls[RouterNames.seoTemplatesItem] as string,
    name: RouterNames.seoTemplatesItem,
    // component: () => import('@/pages/seo/templates/item/index.vue'),
    component: SeoTemplatesItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.templates-item.createTitle') : translate('page.templates-item.editTitle');
      },
    },
  },
];
