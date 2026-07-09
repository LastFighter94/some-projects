import { reactive, ref } from 'vue';
import type { LocationQuery, Router } from 'vue-router';
import type {
  AbstractPagination,
  ServerAbstractPaginationRequest,
} from '@/app/api';
import { getPagination } from '~/app/api/lib/transformer';
import { getQueryValue } from '~/router';
import { DEFAULT_MAX_NUM_ITEMS_PER_PAGE } from '~/shared/config';

export function useSimplePagination(
  router: Router,
  sizePerPage = DEFAULT_MAX_NUM_ITEMS_PER_PAGE,
) {
  const { query } = router.currentRoute.value;

  const pagination = reactive<AbstractPagination>({
    currentPage: getQueryValue('number', query.page),
    totalPages: 1,
  });
  const paginationForRequest = computed<ServerAbstractPaginationRequest>(
    () =>
      ({
        page: pagination.currentPage,
        size: sizePerPage,
      }) satisfies ServerAbstractPaginationRequest,
  );

  const isLoading = ref<boolean>(false);
  const isEndlessLoading = ref<boolean>(false);
  const skeletonCount = sizePerPage;

  function initPagination<T>(data: T) {
    const serverData = data ?? {};
    let needRedirect = false;

    if ('total' in serverData && typeof serverData.total === 'number') {
      const { currentPage, totalPages } = getPagination(
        serverData.total,
        paginationForRequest.value,
      );

      pagination.currentPage = currentPage;
      pagination.totalPages = totalPages;
      needRedirect = serverData && currentPage > totalPages;
    }

    return { needRedirect };
  }

  function onPageChangeInClient(newPage: number) {
    return router.push({ query: { ...query, page: newPage } });
  }

  function onAddingPagesInClient() {
    isEndlessLoading.value = true;

    return onPageChangeInClient(pagination.currentPage + 1);
  }

  function watchHandler<T>(query: LocationQuery) {
    const newPage = getQueryValue('number', query.page, 0);
    if (newPage) {
      pagination.currentPage = newPage;
    } else if (pagination.currentPage > 1) {
      pagination.currentPage = 1;
    }

    scrollUpInClient();
  }

  function setLoader(value: boolean) {
    if (!value) {
      isEndlessLoading.value = value;
      isLoading.value = value;
    }
    if (value && !isEndlessLoading.value) {
      isLoading.value = true;
    }
  }

  function scrollUpInClient() {
    if (isEndlessLoading.value) return;

    window.scrollTo({
      behavior: 'smooth',
      top: 0,
    });
  }

  return {
    pagination,
    paginationForRequest,
    isLoading,
    skeletonCount,
    initPagination,
    onPageChangeInClient,
    onAddingPagesInClient,
    watchHandler,
    setLoader,
  };
}
