import { LocationQuery, RouteLocationNormalizedLoaded } from 'vue-router';
import { navigateTo, type NuxtApp } from 'nuxt/app';
import {
  FACET_SORT,
  CatalogPageQueryKey,
  SORT_TYPE,
  CatalogPageExtra,
} from './model';
import getPage from './composables/get-page.ts';
import filterHandler from './composables/filter-handler.ts';
import { CatalogSelectedFilterItem } from '@/features/catalog/filter-item';
import { routerPath } from '@/router';
import { CatalogChangedRangeFilterItem } from '@/features/catalog/filter-item/model.ts';
import { gtmEvent } from '@/features/analytics/gtm';
import { ProductCardViewType } from '@/features/catalog/sort-panel';

export function useCatalogPage(
  route: RouteLocationNormalizedLoaded,
  extra?: {
    clearWhenQueryIsEmpty?: boolean;
  } & CatalogPageExtra,
) {
  const {
    page,
    isLoading,
    clientRequestToGetPage,
    serverRequestToGetPage,
    clearPage,
  } = getPage();

  function sendAnalyticsEvent() {
    gtmEvent.impressionList(page.products);
  }
  function redirectWithoutPageNum() {
    if (page.pagination && page.pagination.currentPage > page.pagination.totalPages) {
      const { page, ...otherValidRoute } = route.query;

      navigateTo({ query: otherValidRoute });
    }
  }

  return {
    page,
    isLoading,
    filterHandler: {
      setCheckbox: (filterQuery: CatalogSelectedFilterItem) =>
        filterHandler.select(filterQuery, route, page.filters),
      setRange: (filterRange: CatalogChangedRangeFilterItem) =>
        filterHandler.setRange(filterRange, route),
      clearAll: () => filterHandler.clearAll(route, page.filters),
    },
    watchHandler: (value: LocationQuery, oldValue: LocationQuery) => {
      const isHasQuery = !!Object.keys(value).length;

      if (isHasQuery) {
        clientRequestToGetPage(route, extra).finally(() => {
          redirectWithoutPageNum();
          sendAnalyticsEvent();
        });
      } else if (extra?.clearWhenQueryIsEmpty) {
        clearPage();
      } else if (Object.keys(oldValue).length) {
        clientRequestToGetPage(route, extra).finally(() => {
          redirectWithoutPageNum();
          sendAnalyticsEvent();
        });
      }
    },
    getPage: (nuxtApp: NuxtApp) => serverRequestToGetPage(nuxtApp, route, extra),
    changePageNum: (newPage: number) =>
      navigateTo(
        routerPath.catalog({
          query: { ...route.query, [CatalogPageQueryKey.page]: newPage },
          route,
        }),
      ),
    setSort: (sortType: SORT_TYPE) => updateSort(sortType, route),
    sendAnalyticsEvent,
    changeViewType: (type: ProductCardViewType) => {
      page.viewType = type;
    },
  };
}

export function getExtraForCatalogPage(showProductsById?: string[]) {
  let extra: CatalogPageExtra | undefined;

  if (showProductsById?.length) {
    extra = { displaySpecificProductsById: showProductsById };
  }

  return extra;
}

function updateSort(sortType: SORT_TYPE, route: RouteLocationNormalizedLoaded) {
  const query: {
    [CatalogPageQueryKey.sort]?: FACET_SORT;
    [CatalogPageQueryKey.desc]?: boolean;
  } & LocationQuery = { ...route.query };

  if ([SORT_TYPE.PRICE_UP, SORT_TYPE.PRICE_DOWN].includes(sortType)) {
    query[CatalogPageQueryKey.sort] = FACET_SORT.PRICE;
    query[CatalogPageQueryKey.desc] = sortType === SORT_TYPE.PRICE_DOWN;
  } else {
    query[CatalogPageQueryKey.sort] =
      sortType === SORT_TYPE.NAME ? FACET_SORT.NAME : FACET_SORT.POPULARITY;

    if (CatalogPageQueryKey.desc in query) {
      delete query[CatalogPageQueryKey.desc];
    }
  }

  navigateTo(
    routerPath.catalog({
      query,
      route,
    }),
  );
}
