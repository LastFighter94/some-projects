import { FACET_SORT } from './constants.ts';
import { DeliveryTypeEnum } from '@/features/header/region-get-method-modal/model.ts';

interface DefaultCatalogRequest {
  page: number;
  size: number;
  sort?: FACET_SORT;
  desc?: boolean;
}
interface DefaultCatalogFilter {
  facets?: PageSearchFacetFilters;
}
export type SearchPageFilter = DefaultCatalogFilter & {
  q?: string;
  unchangeableQuery?: boolean;
  ids?: string[];
};
export type CategoryCatalogPageFilter = DefaultCatalogFilter & {
  category?: string;
  seoFacet?: string;
};
export type AlphabetCatalogPageFilter = DefaultCatalogFilter & { url?: string };

export interface SearchPageRequest extends DefaultCatalogRequest {
  filters?: SearchPageFilter;
  storeId?: string;
  shippingMethod?: DeliveryTypeEnum;
}
export interface CategoryCatalogPageRequest extends DefaultCatalogRequest {
  filters?: CategoryCatalogPageFilter;
  storeId?: string;
  shippingMethod?: DeliveryTypeEnum;
}
export interface AlphabetCatalogPageRequest extends DefaultCatalogRequest {
  filters?: AlphabetCatalogPageFilter;
}
export type CatalogPageRequest =
  | SearchPageRequest
  | CategoryCatalogPageRequest
  | AlphabetCatalogPageRequest;
export type CatalogPageFilter =
  | SearchPageFilter
  | CategoryCatalogPageFilter
  | AlphabetCatalogPageFilter;
export type CatalogPageExtra = {
  displaySpecificProductsById?: string[];
};

export interface PageSearchFacetFilters {
  STRING?: { [key: string]: Array<string> };
  NUMBER?: { [key: string]: PageSearchFacetFilterDouble };
  NSI?: { [key: string]: Array<string> };
}

export interface PageSearchFacetFilterDouble {
  values?: Set<number>;
  min?: number;
  max?: number;
}
