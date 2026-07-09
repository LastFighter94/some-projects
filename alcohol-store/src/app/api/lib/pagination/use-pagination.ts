import { reactive, ref, type UnwrapRef } from 'vue';
import { createError, navigateTo, type NuxtApp, useAsyncData } from 'nuxt/app';
import {
  type LocationQuery,
  type RouteLocationNormalizedLoaded,
  type RouteLocationRaw,
} from 'vue-router';
import { type AbstractPagination } from '@/app/api';
import { routerName } from '~/router';

export function usePagination<
  P,
  T extends { list: P[]; pagination: AbstractPagination } = {
    list: P[];
    pagination: AbstractPagination;
  },
>(
  serverKey: ComputedRef<string> | string,
  route: RouteLocationNormalizedLoaded,
  request: () => Promise<T | null>,
  nuxtApp: NuxtApp,
) {
  const pageItemsArr = ref<P[]>([]);
  const pagination = reactive({
    currentPage: 1,
    totalPages: 1,
  } satisfies AbstractPagination);
  const isLoading = ref<boolean>(false);
  const isAppendItems = ref<boolean>(false);

  function setPage(data: T) {
    const list = data.list as UnwrapRef<P[]>;

    if (isAppendItems.value) {
      pageItemsArr.value.push(...list);
    } else {
      pageItemsArr.value = list;
    }

    pagination.currentPage = data.pagination.currentPage;
    pagination.totalPages = data.pagination.totalPages;
  }

  async function getPage(redirectUrl?: string | RouteLocationRaw) {
    const { data } = await useAsyncData(serverKey, () => request());
    const serverData = data.value as T | null;

    if (!serverData) {
      if (redirectUrl) {
        nuxtApp.runWithContext(() => navigateTo(redirectUrl));
      } else {
        throw createError({
          statusCode: 404,
          statusMessage: 'Page Not Found',
        });
      }
    }

    if (
      serverData &&
      serverData.pagination &&
      serverData.pagination.currentPage > serverData.pagination.totalPages
    ) {
      nuxtApp.runWithContext(() => navigateTo({}));
    }

    if (serverData) {
      setPage(serverData);
    }
  }

  function onChangePage(newPage: number) {
    navigateTo({
      name: routerName.BLOG,
      query: { ...route.query, page: newPage },
    });
  }

  function onAddingPages() {
    isAppendItems.value = true;
    onChangePage(pagination.currentPage + 1);
  }

  function watchHandler(value: LocationQuery) {
    const isHasQuery = !!Object.keys(value).length;

    if (!isHasQuery) return;

    if (!isAppendItems.value) {
      isLoading.value = true;
    }

    request()
      .then((data) => {
        if (!data) return;

        setPage(data);
      })
      .finally(() => {
        if (isAppendItems.value) {
          isAppendItems.value = false;
        } else {
          isLoading.value = false;
        }
      });

    if (!isAppendItems.value) {
      window.scrollTo({
        behavior: 'smooth',
        top: 0,
      });
    }
  }

  return {
    pageItemsArr,
    pagination,
    isLoading,
    watchHandler,
    getPage,
    onChangePage,
    onAddingPages,
  };
}
