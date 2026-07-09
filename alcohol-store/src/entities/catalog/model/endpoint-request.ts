// ---------------------------
// CONSTANTS
// ---------------------------

export enum CatalogFacetSort {
  NAME = 'NAME',
  PRICE = 'PRICE',
  POPULARITY = 'POPULARITY',
}

// ---------------------------
// DEFAULT
// ---------------------------

export interface CatalogSortPayload {
  sort: CatalogFacetSort;
  desc?: boolean;
}

interface DefaultCatalogRequest<F> extends Partial<CatalogSortPayload> {
  page: number;
  size: number;
  filters?: F;
}

interface DefaultCatalogFilter {
  facets?: CatalogFacetFilters;
}

interface CatalogFacetFilters {
  STRING?: { [key: string]: Array<string> };
  NUMBER?: { [key: string]: CatalogFacetFilterDouble };
  NSI?: { [key: string]: Array<string> };
}

interface CatalogFacetFilterDouble {
  values?: Set<number>;
  min?: number;
  max?: number;
}

// ---------------------------
// FILTER VARIANTS
// ---------------------------

export interface SearchCatalogWidgetFilter extends DefaultCatalogFilter {
  q?: string;
  unchangeableQuery?: boolean;
  ids?: string[];
}

export interface CategoryCatalogWidgetFilter extends DefaultCatalogFilter {
  category?: string;
  seoFacet?: string;
}

export type CatalogWidgetFilter =
  | SearchCatalogWidgetFilter
  | CategoryCatalogWidgetFilter;

// ---------------------------
// REQUEST PAYLOAD VARIANTS
// ---------------------------

export type CategoryCatalogWidgetRequest =
  DefaultCatalogRequest<CategoryCatalogWidgetFilter>;

export type SearchCatalogWidgetRequest =
  DefaultCatalogRequest<SearchCatalogWidgetFilter>;

export type CatalogWidgetRequest =
  | SearchCatalogWidgetRequest
  | CategoryCatalogWidgetRequest;
