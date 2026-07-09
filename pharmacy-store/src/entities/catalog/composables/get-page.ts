import { reactive, Ref, ref } from 'vue';
import { createError, navigateTo, useAsyncData, type NuxtApp } from 'nuxt/app';
import { RouteLocationNormalizedLoaded, RouteRecordName } from 'vue-router';
import {
  CatalogPageApiResponse,
  CatalogPageData,
  CatalogPageExtra,
  defaultCatalogPage,
} from '../model';
import catalogApi from '../api.ts';
import getRequestParams from './get-request-params.ts';
import filterHandler from './filter-handler.ts';
import { useBannerStore } from '@/entities/banner/store.ts';
import { getCatalogPageType } from '@/router';

interface PageData {
  page: CatalogPageData;
  isLoading: Ref<boolean>;
}

export default function getPage() {
  const page = reactive<CatalogPageData>({ ...defaultCatalogPage });
  const isLoading = ref(false);

  return {
    page,
    isLoading,
    clientRequestToGetPage: (
      route: RouteLocationNormalizedLoaded,
      extra?: CatalogPageExtra,
    ) => clientRequestToGetPage(route, { page, isLoading }, extra),
    serverRequestToGetPage: (
      nuxtApp: NuxtApp,
      route: RouteLocationNormalizedLoaded,
      extra?: CatalogPageExtra,
    ) => serverRequestToGetPage(nuxtApp, route, page, extra),
    clearPage: () => setPage(defaultCatalogPage, page, false),
  };
}

async function clientRequestToGetPage(
  route: RouteLocationNormalizedLoaded,
  { isLoading, page }: PageData,
  extra?: CatalogPageExtra,
): Promise<CatalogPageData | null> {
  isLoading.value = true;

  return getCatalogPage(route, extra)
    .then(async ({ formattedData: products }) => {
      if (products) {
        setPage(products, page);
        filterHandler.init(route, products.filters);
      }

      if (products?.redirect) {
        navigateTo(products?.redirect);
        return null;
      }

      await setBanner(String(route.query.text || ''), route.name as string);

      return products;
    })
    .finally(() => {
      isLoading.value = false;
    });
}

async function serverRequestToGetPage(
  nuxtApp: NuxtApp,
  route: RouteLocationNormalizedLoaded,
  page: CatalogPageData,
  extra?: CatalogPageExtra,
) {
  const { data } = await useAsyncData<CatalogPageApiResponse>(
    'getCatalogPage',
    () => getCatalogPage(route, extra),
  );
  const serverData = data.value?.formattedData;
  const { pagination } = serverData || {};

  if (!serverData) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Catalog Page Not Found',
      fatal: true,
      data: {
        sourceData: data.value?.sourceData,
        errorMessage: data.value?.errorMessage,
      },
    });
  }

  if (serverData?.redirect) {
    nuxtApp.runWithContext(() => navigateTo(serverData?.redirect));
    return;
  }

  if (pagination && pagination.currentPage > pagination.totalPages) {
    const { page, ...otherValidRoute } = route.query;

    nuxtApp.runWithContext(() => navigateTo({ query: otherValidRoute }));
  } else {
    setPage(serverData, page);
    filterHandler.init(route, serverData.filters);
  }

  await setBanner(
    String(route.query.text || serverData.id),
    route.name as string,
  );
}

async function setBanner(query: string, routeName: string) {
  const catalogPageType = getCatalogPageType(routeName);
  const bannerStore = useBannerStore();
  bannerStore.setRouteName(routeName);

  if (catalogPageType.isSearchPage) {
    bannerStore.setBannerSearchQuery(query);
  } else if (catalogPageType.isDefaultPage) {
    bannerStore.setBannerCategoryId(query);
  }

  await bannerStore.getBannerList(routeName);
}

function setPage(
  serverData: CatalogPageData,
  page: CatalogPageData,
  checkForEmptiness = true,
) {
  Object.keys(serverData).forEach((name) => {
    const key = name as keyof CatalogPageData;
    const item = serverData[key];

    if (key in page) {
      if (checkForEmptiness && item) {
        // @ts-ignore
        page[key] = item;
      } else {
        // @ts-ignore
        page[key] = item;
      }
    }
  });

  page.attributes = serverData.attributes;
}

function getCatalogPage(
  route: RouteLocationNormalizedLoaded,
  extra?: CatalogPageExtra,
) {
  return catalogApi.getCatalogPage(
    route.name as RouteRecordName,
    getRequestParams(route, extra),
  );
}
