import { reactive, ref, UnwrapRef } from 'vue';
import { createError, navigateTo, useAsyncData } from 'nuxt/app';
import { LocationQuery, RouteLocationRaw } from 'vue-router';
import { AbstractPagination } from '@/app/api';

export function usePagination<
  P,
  T extends { list: P[]; pagination: AbstractPagination } = {
    list: P[];
    pagination: AbstractPagination;
  },
>(serverKey: string, request: () => Promise<T | null>) {
  const page = ref<P[]>([]);
  const pagination = reactive<AbstractPagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const isLoading = ref<boolean>(false);

  function setPage(data: T) {
    page.value = data.list as UnwrapRef<P[]>;
    pagination.currentPage = data.pagination.currentPage;
    pagination.totalPages = data.pagination.totalPages;
  }

  async function getPage(redirectUrl?: string | RouteLocationRaw) {
    const { data } = await useAsyncData(serverKey, request);
    const serverData = data.value as T | null;

    if (!serverData) {
      if (redirectUrl) {
        navigateTo(redirectUrl);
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
      navigateTo({});
    }

    if (serverData) {
      setPage(serverData);
    }
  }

  function watchHandler(value: LocationQuery) {
    const isHasQuery = !!Object.keys(value).length;

    if (!isHasQuery) return;

    isLoading.value = true;

    request()
      .then((data) => {
        if (!data) return;

        setPage(data);
      })
      .finally(() => {
        isLoading.value = false;
      });

    window.scrollTo({
      behavior: 'smooth',
      top: 0,
    });
  }

  return {
    page,
    pagination,
    isLoading,
    watchHandler,
    getPage,
  };
}
