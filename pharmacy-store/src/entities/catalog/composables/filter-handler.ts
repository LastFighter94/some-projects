import { navigateTo } from 'nuxt/app';
import {
  LocationQuery,
  RouteLocationNormalizedLoaded,
  RouteParams,
} from 'vue-router';
import { QUERY_DELIMITER, QUERY_RANGE_DELIMITER } from '@/shared/config';
import {
  CatalogSelectedFilterItem,
  CatalogFilterType,
} from '@/features/catalog/filter-item';
import { routerPath, getQueryValue } from '@/router';
import { CatalogPageQueryKey } from '../model';
import { CatalogChangedRangeFilterItem } from '@/features/catalog/filter-item/model.ts';
import { getNum } from '@/shared/lib/formatter';

export default {
  clearAll,
  select,
  setRange,
  init,
};

function clearAll(
  route: RouteLocationNormalizedLoaded,
  pageFilters: CatalogFilterType[],
) {
  pageFilters.forEach((filter) => {
    filter.items?.forEach((item) => {
      item.checked = false;
    });
  });

  navigateTo(
    routerPath.catalog({
      query: getValidQuery(route.query),
      route,
    }),
  );
}

function select(
  filterQuery: CatalogSelectedFilterItem,
  route: RouteLocationNormalizedLoaded,
  pageFilters: CatalogFilterType[],
) {
  const query = { ...route.query };
  const params: RouteParams = {
    id: route.params.id,
  };
  const queryLen = Object.keys(query).length;
  const hasQuery = !!(
    query &&
    filterQuery.name in query &&
    query[filterQuery.name]
  );
  const seoFacet = getQueryValue('string', route.params.seo);
  let queryValue = hasQuery
    ? getQueryValue('string', query[filterQuery.name])
    : '';
  const currentFilterItem = pageFilters
    .find((filter) => filter.id === filterQuery.name)
    ?.items?.find((item) => item.name === filterQuery.value);

  if (currentFilterItem) {
    currentFilterItem.checked = !filterQuery.checked;
  }

  if (!queryLen && filterQuery.seoFacet) {
    if (!filterQuery.checked && !seoFacet) {
      params.seo = filterQuery.seoFacet;
    }

    navigateTo(routerPath.catalog({ route, params }));
  } else {
    // Атрибут уже был выбран. Значит его хотят убрать. Удаляем атрибут из URL
    if (filterQuery.checked && hasQuery) {
      const hasQueryValue = queryValue.includes(filterQuery.value);

      if (hasQueryValue) {
        const reg = new RegExp(`${QUERY_DELIMITER}$|^${QUERY_DELIMITER}`);

        queryValue = queryValue.replace(filterQuery.value, '').replace(reg, '');

        if (!queryValue) {
          delete query[filterQuery.name];
        }
      }
    } else if (hasQuery) {
      // Атрибут есть в URL, но не выбран и значение не совпадают
      // Значит это атрибут с перечислением свойств. Добавляем новое значение
      if (!queryValue.includes(filterQuery.value)) {
        queryValue = `${queryValue}${QUERY_DELIMITER}${filterQuery.value}`;
      }
    } else {
      queryValue = filterQuery.value;
    }

    if (seoFacet) {
      for (let i = 0; i < pageFilters.length; i += 1) {
        const currentSeoFilter = pageFilters[i];
        const seoFilterValue = currentSeoFilter.items?.find(
          (item) => item.seoFacet === seoFacet,
        );

        if (seoFilterValue) {
          query[currentSeoFilter.id] = seoFilterValue.name;
          break;
        }
      }
    }

    navigateTo(
      routerPath.catalog({
        query: queryValue
          ? { ...query, [filterQuery.name]: queryValue }
          : query,
        route,
        params,
      }),
    );
  }
}

function setRange(
  filterRange: CatalogChangedRangeFilterItem,
  route: RouteLocationNormalizedLoaded,
) {
  const query = { ...route.query };

  if (filterRange.selected) {
    query[filterRange.code] =
      `${filterRange.valueFrom}${QUERY_RANGE_DELIMITER}${filterRange.valueTo}`;
  } else {
    delete query[filterRange.code];
  }

  navigateTo(
    routerPath.catalog({
      query,
      route,
      params: {
        id: route.params.id,
      },
    }),
  );
}

/**
 * Во время получения данных с сервера
 * Мы проходимся по URL страницы
 * Если в URL есть идентичное название и значение, как в фасете
 * То мы фасет помечаем, как выбранный
 *
 * @param query
 * @param params
 * @param pageFilters
 */
function init(
  { query, params }: RouteLocationNormalizedLoaded,
  pageFilters: CatalogFilterType[],
) {
  const seoFacet = getQueryValue('string', params.seo);

  if (seoFacet) {
    const currentFilter = pageFilters
      .flatMap((filter) => filter.items || [])
      .find((item) => item.seoFacet === seoFacet);

    if (currentFilter) {
      currentFilter.checked = true;
    }
  } else {
    const queryKeys = Object.keys(query);

    queryKeys.forEach((queryKey) => {
      const isRange = !!query[queryKey]?.includes(QUERY_RANGE_DELIMITER);
      const currentFilter = pageFilters.find(
        (filter) => filter.id === queryKey,
      );

      if (currentFilter) {
        if (isRange) {
          const [startRange, endRange] = getQueryValue(
            'string',
            query[queryKey],
          ).split(QUERY_RANGE_DELIMITER);

          if (currentFilter.sum) {
            currentFilter.sum.valueFrom = getNum(startRange);
            currentFilter.sum.valueTo = getNum(endRange);
            currentFilter.sum.selected = true;
          }
        } else {
          const queryList = getQueryValue('string', query[queryKey]).split(
            QUERY_DELIMITER,
          );

          queryList.forEach((currentQuery) => {
            const current = currentFilter.items?.find(
              (item) => item.name === currentQuery,
            );

            if (current) {
              current.checked = true;
            }
          });
        }
      }
    });
  }
}

function getValidQuery(query: LocationQuery) {
  return Object.values(CatalogPageQueryKey).reduce(
    (prev: { [key in CatalogPageQueryKey]?: string }, item) => {
      const currentQuery = query && item in query && query[item];

      if (currentQuery && !Array.isArray(currentQuery)) {
        prev[item] = currentQuery;
      }

      return prev;
    },
    {},
  );
}
