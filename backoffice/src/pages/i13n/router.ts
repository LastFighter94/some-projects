import { RouteRecordRaw } from 'vue-router';
import { CREATE_MODE, Roles, RouterNames, RouterUrls } from '@/router/model.ts';
import i13nCountries from '@/pages/i13n/countries/index.vue';
import i13nLanguages from '@/pages/i13n/languages/index.vue';
import i13nBaseStores from '@/pages/i13n/basestores/index.vue';
import i13nRegions from '@/pages/i13n/regions/index.vue';
import i13nCities from '@/pages/i13n/cities/index.vue';
import i13nMetros from '@/pages/i13n/metros/index.vue';
import i13nStores from '@/pages/i13n/stores/index.vue';
import i13nStoreTypes from '@/pages/i13n/store-types/index.vue';
import i13nLocalization from '@/pages/i13n/localization/index.vue';
import i13nLocales from '@/pages/i13n/locales/index.vue';
import i13nPriceTypes from '@/pages/i13n/price-types/index.vue';
import i13nSchedules from '@/pages/i13n/schedules/index/index.vue';
import i13nSchedulesItem from '@/pages/i13n/schedules/item/index.vue';
import i13nStorehouseBrand from '@/pages/i13n/storehouse-brand/index/index.vue';
import i13nStorehouseBrandItem from '@/pages/i13n/storehouse-brand/item/index.vue';
import { translate } from '@/utils/i18n';

// Интернационализация
export const routerUrls: RouterUrls = {
  [RouterNames.i13n]: '/i13n',
  [RouterNames.i13nCountries]: '/i13n/countries',
  [RouterNames.i13nLanguages]: '/i13n/languages',
  [RouterNames.i13nBaseStores]: '/i13n/basestores',
  [RouterNames.i13nRegions]: '/i13n/regions',
  [RouterNames.i13nCities]: '/i13n/cities',
  [RouterNames.i13nMetros]: '/i13n/metros',
  [RouterNames.i13nStores]: '/i13n/stores',
  [RouterNames.i13nStoreTypes]: '/i13n/store-types',
  [RouterNames.i13nLocalization]: '/i13n/localization',
  [RouterNames.i13nLocales]: '/i13n/locales',
  [RouterNames.i13nPriceTypes]: '/i13n/price-types',
  [RouterNames.i13nSchedules]: '/i13n/schedules',
  [RouterNames.i13nSchedulesItem]: '/i13n/schedules/:id',
  [RouterNames.i13nStorehouseBrand]: '/i13n/storehouse-brand',
  [RouterNames.i13nStorehouseBrandItem]: '/i13n/storehouse-brand/:id',
};

export const routes: Array<RouteRecordRaw> = [
  { // справочник - Страны
    path: routerUrls[RouterNames.i13nCountries] as string,
    name: RouterNames.i13nCountries,
    // component: () => import('@/pages/i13n/countries/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN],
      title: translate('menu.countries'),
    },
    component: i13nCountries,
  },
  { // справочник - Языки
    path: routerUrls[RouterNames.i13nLanguages] as string,
    name: RouterNames.i13nLanguages,
    // component: () => import('@/pages/i13n/languages/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN],
      title: translate('menu.languages'),
    },
    component: i13nLanguages,
  },
  { // справочник - Базовые магазины
    path: routerUrls[RouterNames.i13nBaseStores] as string,
    name: RouterNames.i13nBaseStores,
    // component: () => import('@/pages/i13n/basestores/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN],
      title: translate('menu.basestores'),
    },
    component: i13nBaseStores,
  },
  { // справочник - Регионы
    path: routerUrls[RouterNames.i13nRegions] as string,
    name: RouterNames.i13nRegions,
    // component: () => import('@/pages/i13n/regions/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN],
      title: translate('menu.regions'),
    },
    component: i13nRegions,
  },
  { // справочник - Города
    path: routerUrls[RouterNames.i13nCities] as string,
    name: RouterNames.i13nCities,
    // component: () => import('@/pages/i13n/cities/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN],
      title: translate('menu.cities'),
    },
    component: i13nCities,
  },
  { // справочник - Метро
    path: routerUrls[RouterNames.i13nMetros] as string,
    name: RouterNames.i13nMetros,
    // component: () => import('@/pages/i13n/metros/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN],
      title: translate('menu.metros'),
    },
    component: i13nMetros,
  },
  { // справочник - Склады
    path: routerUrls[RouterNames.i13nStores] as string,
    name: RouterNames.i13nStores,
    // component: () => import('@/pages/i13n/stores/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN],
      title: translate('menu.stores'),
    },
    component: i13nStores,
  },
  { // справочник - Типы складов
    path: routerUrls[RouterNames.i13nStoreTypes] as string,
    name: RouterNames.i13nStoreTypes,
    // component: () => import('@/pages/i13n/store-types/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN],
      title: translate('menu.storeTypes'),
    },
    component: i13nStoreTypes,
  },
  { // справочник - Локализация текста
    path: routerUrls[RouterNames.i13nLocalization] as string,
    name: RouterNames.i13nLocalization,
    // component: () => import('@/pages/i13n/localization/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN],
      title: translate('menu.localization'),
    },
    component: i13nLocalization,
  },
  { // справочник - Локали
    path: routerUrls[RouterNames.i13nLocales] as string,
    name: RouterNames.i13nLocales,
    // component: () => import('@/pages/i13n/locales/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN],
      title: translate('menu.locales'),
    },
    component: i13nLocales,
  },
  { // справочник - Типы прайс-листов
    path: routerUrls[RouterNames.i13nPriceTypes] as string,
    name: RouterNames.i13nPriceTypes,
    // component: () => import('@/pages/i13n/price-types/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN],
      title: translate('menu.priceTypes'),
    },
    component: i13nPriceTypes,
  },
  { // справочник - расписание складов
    path: routerUrls[RouterNames.i13nSchedules] as string,
    name: RouterNames.i13nSchedules,
    // component: () => import('@/pages/i13n/price-types/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN],
      title: translate('menu.schedules'),
    },
    component: i13nSchedules,
  },
  { // справочник - редактирование - расписание складов
    path: routerUrls[RouterNames.i13nSchedulesItem] as string,
    name: RouterNames.i13nSchedulesItem,
    // component: () => import('@/pages/i13n/price-types/index.vue'),
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.i13n-schedules-item.createTitle') : translate('page.i13n-schedules-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN],
    },
    component: i13nSchedulesItem,
  },
  { // Cправочник - Бренды складов
    path: routerUrls[RouterNames.i13nStorehouseBrand] as string,
    name: RouterNames.i13nStorehouseBrand,
    // component: () => import('@/pages/i13n/storehouse-brand/index.vue'),
    meta: {
      title: translate('page.i13n-storehouse-brand.title'),
      roles: [Roles.ROOT, Roles.ADMIN],
    },
    component: i13nStorehouseBrand,
  },
  { // Cправочник - Редактирование - Бренды складов
    path: routerUrls[RouterNames.i13nStorehouseBrandItem] as string,
    name: RouterNames.i13nStorehouseBrandItem,
    // component: () => import('@/pages/i13n/storehouse-brand/index.vue'),
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.i13n-storehouse-brand-item.createTitle') : translate('page.i13n-storehouse-brand-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN],
    },
    component: i13nStorehouseBrandItem,
  },
];
