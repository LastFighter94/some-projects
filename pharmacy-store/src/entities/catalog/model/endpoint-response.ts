import {
  AbstractResponseFromServer,
  BreadcrumbFromServer,
  FileFromServer,
  ProductAttributeFromServer,
  ProductSearchDto,
} from '@/entities/product';

export interface AlphabetCatalogPageResponse
  extends AbstractResponseFromServer {
  data?: {
    id?: string;
    name?: string;
    url?: string;
    facets?: FacetDto[];
    products?: BasePageResponseProductSearchDto;
    certificates?: FileFromServer[];
    attributes?: ProductAttributeFromServer[] | undefined;
  };
}
export type CatalogPageResponse =
  | AlphabetCatalogPageResponse
  | ProductCategoryResponse
  | SearchResponseProductSearchDto;

export interface ProductCategoryResponse {
  metadata?: Metadata;
  data?: ResponseData;
}

export interface Metadata {
  breadcrumbs?: BreadcrumbFromServer[];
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
  children?: Array<CategoryDto>;
  products?: BasePageResponseProductSearchDto;
  facets?: Array<FacetDto>;
  certificates?: FileFromServer[];
  seoText?: string;
  seoTextBaseRegion?: string;
  seoH1?: string;
}

export interface CategoryDto {
  name?: string;
  url?: string;
}

export interface BasePageResponseProductSearchDto {
  items: Array<ProductSearchDto>;
  total: number;
}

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

export interface FacetDto {
  type?: FacetDtoTypeEnum;
  attributes?: Array<Attribute>;
}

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

export interface Attribute {
  name?: string;
  code?: string;
  min?: number;
  max?: number;
  values?: Array<Value>;
}

export interface Value {
  name?: string;
  amount?: number;
  selected?: boolean;
  seoFacet?: string;
}

export interface SearchResponseProductSearchDto {
  metadata?: Metadata;
  data?: ResponseDataProductSearchDto;
  redirect?: string;
  initialQuery?: string;
  fixedQuery?: string;
}

export interface ResponseDataProductSearchDto {
  result?: BasePageResponseProductSearchDto;
  facets?: Array<FacetDto>;
}
