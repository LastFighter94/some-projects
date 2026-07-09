import { RouteLocationNormalizedLoaded, RouteRecordName } from 'vue-router';
import {
  CatalogPageFilter,
  CatalogPageQueryKey,
  CatalogPageRequest,
  CategoryCatalogPageFilter,
  FACET_SORT,
  AlphabetCatalogPageFilter,
  SearchPageFilter,
  CatalogPageExtra,
} from '../model';
import {
  NUM_PRODUCTS_PER_PAGE,
  QUERY_DELIMITER,
  QUERY_RANGE_DELIMITER,
} from '@/shared/config';
import { getCatalogPageType, getQueryValue } from '@/router';
import { getNum } from '@/shared/lib/formatter';

export default function getRequestParams(
  route: RouteLocationNormalizedLoaded,
  extra?: CatalogPageExtra,
): CatalogPageRequest {
  const { query } = route;
  const req: CatalogPageRequest = {
    page: getQueryValue('number', query.page),
    size: NUM_PRODUCTS_PER_PAGE,
    filters: getFiltersForRequestParams(route, extra),
  };
  const queryParams = {
    sort: getQueryValue('string', query.sort),
    desc: getQueryValue('string', query.desc),
  };

  if (
    queryParams.sort &&
    Object.values(FACET_SORT).includes(queryParams.sort as FACET_SORT)
  ) {
    req.sort = queryParams.sort as FACET_SORT;
  }
  if (queryParams.desc && ['true', 'false'].includes(queryParams.desc)) {
    req.desc = queryParams.desc === 'true';
  }

  return req;
}

function getFiltersForRequestParams(
  { query, params, name }: RouteLocationNormalizedLoaded,
  extra?: CatalogPageExtra,
): CatalogPageFilter {
  const filters: CatalogPageFilter = {};
  const catalogQuery = Object.keys(CatalogPageQueryKey);
  const id = getQueryValue('string', params.id);
  const queryList = Object.keys(query);
  const catalogPageType = getCatalogPageType(name as RouteRecordName);

  if (
    catalogPageType.isPromotionPage &&
    extra?.displaySpecificProductsById?.length
  ) {
    (filters as SearchPageFilter).ids = extra.displaySpecificProductsById;
  } else if (catalogPageType.isSearchPage) {
    const search = getQueryValue('string', query.text);
    const unchangeableQuery = getQueryValue('string', query.unchangeableQuery);

    if (search) {
      (filters as SearchPageFilter).q = search;
    }

    if (unchangeableQuery) {
      (filters as SearchPageFilter).unchangeableQuery = true;
    }
  } else {
    const seoFacet = getQueryValue('string', params.seo);

    if (seoFacet) {
      (filters as CategoryCatalogPageFilter).seoFacet = seoFacet;
    }
  }

  if (id) {
    if (catalogPageType.isMnnPage || catalogPageType.isManufacturerPage) {
      (filters as AlphabetCatalogPageFilter).url = id;
    } else {
      (filters as CategoryCatalogPageFilter).category = id;
    }
  }

  if (queryList.length) filters.facets = {};

  queryList.forEach((attributeId) => {
    if (attributeId === 'unchangeableQuery') {
      return;
    }

    const facetValue = getQueryValue('string', query[attributeId]);

    if (!facetValue || catalogQuery.includes(attributeId) || !filters.facets)
      return;

    const isRange = facetValue.includes(QUERY_RANGE_DELIMITER);

    if (isRange) {
      const [startRange, endRange] = facetValue.split(QUERY_RANGE_DELIMITER);

      filters.facets.NUMBER = filters.facets.NUMBER || {};
      filters.facets.NUMBER[attributeId] = {
        min: getNum(startRange),
        max: getNum(endRange),
      };
    } else {
      filters.facets.STRING = filters.facets.STRING || {};
      filters.facets.STRING[attributeId] = facetValue.split(QUERY_DELIMITER);
    }
  });

  return filters;
}
