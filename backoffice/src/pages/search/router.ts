import { RouteRecordRaw } from 'vue-router';
import { CREATE_MODE, Roles, RouterNames, RouterUrls } from '@/router/model.ts';

import SearchAutoHintsPage from '@/pages/search/auto-hints/index/index.vue';
import SearchAutoHintsItem from '@/pages/search/auto-hints/item/index.vue';
import KeywordsPage from '@/pages/search/keywords/index/index.vue';
import KeywordsItem from '@/pages/search/keywords/item/index.vue';
import SearchSynonymPage from '@/pages/search/synonym/index/index.vue';
import SearchSynonymItem from '@/pages/search/synonym/item/index.vue';

import { translate } from '@/utils/i18n';

export const routerUrls: RouterUrls = {
  [RouterNames.autoHints]: '/search/auto-hints',
  [RouterNames.autoHintsItem]: '/search/auto-hints/:id',
  [RouterNames.keywords]: '/search/keywords',
  [RouterNames.keywordsItem]: '/search/keywords/:id',
  [RouterNames.synonym]: '/search/synonym',
  [RouterNames.synonymItem]: '/search/synonym/:id',
};

export const routes: Array<RouteRecordRaw> = [
  { // Поиск - автоподсказки
    path: routerUrls[RouterNames.autoHints] as string,
    name: RouterNames.autoHints,
    component: SearchAutoHintsPage,
    meta: {
      title: translate('page.auto-hints.autoHints'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Поиск - автоподсказки - Создание и Редактирование
    path: routerUrls[RouterNames.autoHintsItem] as string,
    name: RouterNames.autoHintsItem,
    meta: {
      title: (route) => (route.path.includes('/create')
        ? translate('page.auto-hints-item.createNewTitle')
        : translate('page.auto-hints-item.editTitle')),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    component: SearchAutoHintsItem,
  },
  { // Поиск - Синонимы
    path: routerUrls[RouterNames.synonym] as string,
    name: RouterNames.synonym,
    meta: {
      title: translate('page.synonym.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/search/synonym/index/index.vue'),
    component: SearchSynonymPage,
  },
  { // Поиск - Синонимы - Создание и Редактирование
    path: routerUrls[RouterNames.synonymItem] as string,
    name: RouterNames.synonymItem,
    // component: () => import('@/pages/search/synonym/item/index.vue'),
    component: SearchSynonymItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.synonym-item.createTitle') : translate('page.synonym-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Поиск - Ключевые слова
    path: routerUrls[RouterNames.keywords] as string,
    name: RouterNames.keywords,
    component: KeywordsPage,
    meta: {
      title: translate('page.keywords.keywords'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Поиск - Ключевые слова - Создание и Редактирование
    path: routerUrls[RouterNames.keywordsItem] as string,
    name: RouterNames.keywordsItem,
    meta: {
      title: (route) => (route.path.includes('/create')
        ? translate('page.keywords-item.createNewTitle')
        : translate('page.keywords-item.editTitle')),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    component: KeywordsItem,
  },
];
