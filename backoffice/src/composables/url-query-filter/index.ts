import { watch, Ref, ref, onMounted } from 'vue';
import forEach from 'lodash/forEach';
import isNil from 'lodash/isNil';
import cloneDeep from 'lodash/cloneDeep';
import { useRouter, useRoute } from 'vue-router';
import { encode, decode } from 'js-base64';

/**
 * Сохраняем фильтр в url как query параметры
 * @param filter
 * @param activePage
 */
export function useQueryFilter(filter: Record<string, any>, activePage?: Ref<number>) {
  const router = useRouter();
  const route = useRoute();
  const watchFilters = ref(false);

  watch(filter, () => {
    saveFilterToQuery();
  });

  if (activePage) {
    watch(activePage, () => {
      saveFilterToQuery();
    });
  }

  onMounted(() => {
    setTimeout(() => {
      watchFilters.value = true;
    }, 200);
  });

  function saveFilterToQuery() {
    if (!watchFilters.value) {
      return;
    }

    let queryFilter = '';
    try {
      queryFilter = encode(JSON.stringify({ ...filter, activePage: activePage?.value }));
    } catch (e) {
      // eslint-disable-next-line
      console.error(e);
    }

    router.replace({
      query: {
        filter: queryFilter,
      },
    });
  }

  function getQueryFilterObject() {
    let data = {};

    if (!route.query?.filter) {
      return data;
    }

    try {
      const f = String(route.query?.filter);
      data = JSON.parse(decode(f));
    } catch (e) {
      // eslint-disable-next-line
      console.error(e);
    }

    return data;
  }

  function initFilter(filter: Record<string, any>) {
    const newFilterParams = cloneDeep(filter || {});
    const queryFilter: {[key: string]: any} = getQueryFilterObject();
    let activePage = 1;

    forEach(queryFilter, (value, key) => {
      if (typeof newFilterParams[key] !== 'undefined' && !isNil(value)) {
        newFilterParams[key] = value;
      }
    });

    if (queryFilter.activePage) {
      activePage = Number(queryFilter.activePage) || 1;
    }

    return {
      queryFilter: newFilterParams,
      queryActivePage: activePage,
    };
  }

  return {
    initFilter,
  };
}
