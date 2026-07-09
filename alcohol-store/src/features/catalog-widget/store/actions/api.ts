import type {
  LocationQuery,
  LocationQueryValue,
  RouteLocationNormalizedLoaded,
  RouteParamsGeneric,
  RouteRecordName,
} from 'vue-router';
import {
  type CatalogWidgetRequest,
  type CatalogWidgetFilter,
  type SearchCatalogWidgetFilter,
  type CategoryCatalogWidgetFilter,
  type FacetDto,
} from '~/entities/catalog/model';
import {
  CatalogFacetSort,
  AllowedCatalogWidgetQueryKey,
} from '~/entities/catalog/model';
import { getQueryValue, routerName } from '~/router';
import { getNum } from '~/shared/lib/formatter/num.ts';
import { catalogEndpoints } from '~/entities/catalog/api.ts';

export const catalogWidgetApiStoreActions = {
  fetchCatalog,
  validateQueryWithFacets,
};

function validateQueryWithFacets(query: LocationQuery, facets?: FacetDto[]) {
  const result = {
    needRedirect: false,
    validatedQuery: {} as LocationQuery,
  };

  if (!facets) return result;

  const sortedQuery = sortQuery(query);
  const facetMap = new Map<string, string[]>();
  const allowedKeys = Object.keys(AllowedCatalogWidgetQueryKey);

  facets.forEach((facet) => {
    facet.attributes?.forEach((attr) => {
      if (!sortedQuery[attr.code]) return;

      facetMap.set(
        attr.code,
        attr.values.filter((v) => !!v.selected).map((v) => v.name),
      );
    });
  });

  Object.entries(sortedQuery).forEach(([code, rawQueryValue]) => {
    if (code === 'price.min' || code === 'price.max') {
      result.validatedQuery[code] = rawQueryValue;
      return;
    }

    const facet = facetMap.get(code);

    if (allowedKeys.includes(code)) {
      result.validatedQuery[code] = rawQueryValue;
      return;
    }
    if (!facet) return;

    const queryValues = Array.isArray(rawQueryValue)
      ? rawQueryValue
      : [rawQueryValue];

    const filteredValues = queryValues.filter((v) => v && facet.includes(v));

    if (filteredValues.length) {
      result.validatedQuery[code] =
        filteredValues.length === 1 ? filteredValues[0] : filteredValues.sort();
    }
  });

  result.validatedQuery = sortQuery(result.validatedQuery);
  result.needRedirect =
    JSON.stringify(sortedQuery) !== JSON.stringify(result.validatedQuery);

  return result;
}

function sortQuery(query: LocationQuery) {
  const sorted: LocationQuery = {};

  Object.keys(query)
    .sort()
    .forEach((key) => {
      const value = query[key];

      if (Array.isArray(value)) {
        sorted[key] = [...value].sort();
      } else {
        sorted[key] = value;
      }
    });

  return sorted;
}

async function fetchCatalog(
  route: RouteLocationNormalizedLoaded,
  sizePerPage: number,
) {
  const { query, params, name } = route;
  const { isSearchPage } = getCatalogWidgetFlags(name);
  const baseReq = buildBaseRequestPayload(query, sizePerPage);

  if (isSearchPage) {
    return catalogEndpoints.findProducts({
      ...baseReq,
      filters: {
        ...parseSearchFilter(query),
        facets: baseReq.filters?.facets || {},
      },
    });
  }

  return catalogEndpoints.findByIdOrUrl({
    ...baseReq,
    filters: {
      ...parseCategoryFilter(params),
      facets: baseReq.filters?.facets || {},
    },
  });
}

function buildBaseRequestPayload(
  query: LocationQuery,
  sizePerPage: number,
): CatalogWidgetRequest {
  const facets = parseFacetFilter(query);

  return {
    page: getQueryValue('number', query[AllowedCatalogWidgetQueryKey.page]),
    size: sizePerPage,
    filters: facets && Object.keys(facets).length ? { facets } : {},
    ...parseSortParams(query),
  };
}

// function prepareRequestPayload(
//   route: RouteLocationNormalizedLoaded,
//   sizePerPage: number,
// ): CatalogWidgetRequest {
//   const { query } = route;
//
//   return {
//     page: getQueryValue('number', query[AllowedCatalogWidgetQueryKey.page]),
//     size: sizePerPage,
//     filters: parseFilterParams(route),
//     ...parseSortParams(query),
//   };
// }

function parseSortParams(query: LocationQuery): {
  sort?: CatalogFacetSort;
  desc?: boolean;
} {
  const sort = getQueryValue(
    'string',
    query[AllowedCatalogWidgetQueryKey.sort],
  );
  const desc = getQueryValue(
    'string',
    query[AllowedCatalogWidgetQueryKey.desc],
  );

  const result: { sort?: CatalogFacetSort; desc?: boolean } = {};

  if (
    sort &&
    Object.values(CatalogFacetSort).includes(sort as CatalogFacetSort)
  ) {
    result.sort = sort as CatalogFacetSort;
  }

  if (desc && ['true', 'false'].includes(desc)) {
    result.desc = desc === 'true';
  }

  return result;
}

// function parseFilterParams(
//   route: RouteLocationNormalizedLoaded,
// ): CatalogWidgetFilter {
//   const { query, params, name } = route;
//   const { isSearchPage, isCategoryPage } = getCatalogWidgetFlags(name);
//
//   let filters: CatalogWidgetFilter = {};
//   const facets = parseFacetFilter(query);
//
//   if (isSearchPage) {
//     filters = parseSearchFilter(query);
//   } else if (isCategoryPage) {
//     filters = parseCategoryFilter(params);
//   }
//
//   if (facets && Object.keys(facets).length) {
//     filters.facets = facets;
//   }
//
//   return filters;
// }

function parseSearchFilter(
  query: LocationQuery,
): SearchCatalogWidgetFilter | {} {
  const q = getQueryValue('string', query[AllowedCatalogWidgetQueryKey.text]);

  return q ? { q } : {};
}

function parseCategoryFilter(
  routeParams: RouteParamsGeneric,
): CategoryCatalogWidgetFilter | {} {
  const category = getQueryValue('string', routeParams.id);
  const seoFacet = getQueryValue('string', routeParams.seo);

  const result: CategoryCatalogWidgetFilter = {};

  if (category) result.category = category;
  if (seoFacet) result.seoFacet = seoFacet;

  return result;
}

function parseFacetFilter(query: LocationQuery): CatalogWidgetFilter['facets'] {
  const disallowedKeys = Object.keys(AllowedCatalogWidgetQueryKey);
  const facetKeys = Object.keys(query);
  const facets: CatalogWidgetFilter['facets'] = {};

  const isEmpty = (v: LocationQueryValue | LocationQueryValue[]) =>
    v === '' || v == null || (typeof v === 'string' && v.trim() === '');

  const getCleanQueryValue = (
    value: LocationQueryValue | LocationQueryValue[],
  ): string | null | string[] => {
    if (!Array.isArray(value))
      return value !== null && !isEmpty(value) ? value.trim() : null;

    const cleaned = value.filter((v) => !isEmpty(v));
    const unique = Array.from(cleaned);

    if (unique.length === 1) {
      return unique[0];
    }
    if (unique.length > 1) {
      return unique as string[];
    }

    return null;
  };

  facetKeys.forEach((key) => {
    const facetValue = getCleanQueryValue(query[key]);

    if (disallowedKeys.includes(key) || !facetValue) return;

    const isRange = key.includes('.');

    if (isRange) {
      const [code, scale] = key.split('.');

      if (!facets.NUMBER) facets.NUMBER = {};
      facets.NUMBER[code] = {
        ...facets.NUMBER[code],
        [scale]: getNum(Array.isArray(facetValue) ? facetValue[0] : facetValue),
      };

      return;
    }

    if (!facets.STRING) facets.STRING = {};
    facets.STRING[key] = Array.isArray(facetValue) ? facetValue : [facetValue];
  });

  return facets;
}

function getCatalogWidgetFlags(routeName: RouteRecordName) {
  return {
    isSearchPage: routeName === routerName.SEARCH_RESULT,
    isCategoryPage: routeName === routerName.CATALOG_BY_CATEGORY,
  };
}
