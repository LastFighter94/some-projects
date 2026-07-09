import { useRoute, useRouter } from 'vue-router';
import debounce from 'lodash.debounce';
import { useUrlStore } from 'src/stores/urlStore';
import { computed, watch } from 'vue';

export function useUrl() {
  const route = useRoute();
  const router = useRouter();
  const urlStore = useUrlStore();

  function routerPush() {
    const currentPath = route.path;
    const query = urlStore.getQueryString;
    router.replace(`${currentPath}?${query}`);
  }

  const routerPushDebounced = debounce(routerPush, 10);

  function changeQueryParams(param: Record<string, string | null>) {
    const queryParams: Record<string, string | null> = {
      ...(route.query as Record<string, string>),
      ...param,
    };

    urlStore.setQueryState(queryParams);
  }

  const queryParams = computed(() => urlStore.getParams);

  watch(() => urlStore.getQueryString, routerPushDebounced);

  // чтобы получить начальные значения
  urlStore.resetQueryState();
  changeQueryParams({});

  return { route, router, changeQueryParams, queryParams };
}
