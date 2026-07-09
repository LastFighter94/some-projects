import { type ProductSearchDto } from '~/entities/product/model/server-model.ts';
import type { BreadcrumbFromServer } from '~/entities/product';

// -------------------------------------------
// CONSTANTS
// -------------------------------------------

export const FacetDtoTypeEnum = {
  String: 'STRING',
  Boolean: 'BOOLEAN',
  List: 'LIST',
  Dictionary: 'DICTIONARY',
  Html: 'HTML',
  Range: 'RANGE',
  Date: 'DATE',
  Number: 'NUMBER',
} as const;

export type FacetDtoTypeEnum =
  (typeof FacetDtoTypeEnum)[keyof typeof FacetDtoTypeEnum];

export const ResponseDataPageTypeEnum = {
  ProductTile: 'PRODUCT_TILE',
  SpreadingPage: 'SPREADING_PAGE',
} as const;

export type ResponseDataPageTypeEnum =
  (typeof ResponseDataPageTypeEnum)[keyof typeof ResponseDataPageTypeEnum];

export const ResponseDataTargetLinkEnum = {
  Blank: 'BLANK',
  Self: 'SELF',
} as const;

export type ResponseDataTargetLinkEnum =
  (typeof ResponseDataTargetLinkEnum)[keyof typeof ResponseDataTargetLinkEnum];

// -------------------------------------------
// DEFAULT FACET WITH ATTRIBUTE AND VALUE
// -------------------------------------------

interface DefaultFacet<T extends FacetDtoTypeEnum, A> {
  type: T;
  attributes?: A[];
}

interface DefaultAttribute {
  name: string;
  code: string;
  values: Value[];
}

interface NumberAttribute extends DefaultAttribute {
  min?: number;
  max?: number;
}

type FacetString = DefaultFacet<
  typeof FacetDtoTypeEnum.String,
  DefaultAttribute
>;

type FacetNumber = DefaultFacet<
  typeof FacetDtoTypeEnum.Number,
  NumberAttribute
>;

export type FacetDto = FacetString | FacetNumber;

export type Attribute = DefaultAttribute & NumberAttribute;

export interface Value {
  name: string;
  amount?: number;
  selected?: boolean;
  seoFacet?: string;
}

// -------------------------------------------
// METADATA
// -------------------------------------------

export interface Metadata {
  breadcrumbs?: BreadcrumbFromServer[];
}

// -------------------------------------------
// CATEGORY
// -------------------------------------------

export interface CategoryDto {
  name: string;
  url: string;
}

// -------------------------------------------
// RESPONSE: product-search/category (category page)
// -------------------------------------------

export interface ProductCategoryResponse {
  metadata?: Metadata;
  data?: ResponseData;
}

export interface ResponseData {
  id?: string;
  name?: string;
  decName?: string;
  url?: string;
  pageInfo?: string;
  pageType?: ResponseDataPageTypeEnum;
  targetLink?: ResponseDataTargetLinkEnum;
  icon?: { [key: string]: string };
  banner?: { [key: string]: string };
  children?: Array<Partial<CategoryDto> & { id?: string }>;
  products?: BasePageResponseProductSearchDto;
  facets?: Array<FacetDto>;
  // certificates?: FileFromServer[];
  seoText?: string;
  seoH1?: string;
}

export interface BasePageResponseProductSearchDto {
  items: Array<ProductSearchDto>;
  total: number;
}

// -------------------------------------------
// RESPONSE: product-search (search page)
// -------------------------------------------

export interface SearchResponseProductSearchDto {
  metadata?: Metadata;
  data?: ResponseDataProductSearchDto;
  redirect?: string;
}

export interface ResponseDataProductSearchDto {
  result?: BasePageResponseProductSearchDto;
  facets?: Array<FacetDto>;
}

// -------------------------------------------
// TODO: REMOVE
// -------------------------------------------

export interface selectedFilterChipArrValue {
  label: string; // Название фильтра ("Цвет вина", "Бренд" и т.д.)
  filterType: string; // STRING, NUMBER и т.п.
  code: string; // "color", "brand" и т.д.
  values: Value[]; // Все значения, не только выбранные
}
