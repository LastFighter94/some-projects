import { ProductCardData } from '@/features/product/card';
import { CatalogFilterType } from '@/features/catalog/filter-item';
import { FormSelectOption, FormSelectValue } from '@/shared/ui/form/select';
import { ProductCardViewType } from '@/features/catalog/sort-panel';
import { AbstractApiBody, AbstractPagination } from '@/app/api';
import { ProductTagProp } from '@/features/product/tag';
import { FACET_SORT, SORT_TYPE } from './constants';
import { BreadcrumbFromServer, FileFromServer, ProductAttributeFromServer } from '@/entities/product';
import { THEME } from '@/shared/lib/theme';
import {
  AlphabetCatalogPageResponse,
  ProductCategoryResponse,
  SearchResponseProductSearchDto,
} from './endpoint-response.ts';

export const sortDictionary: { [key in SORT_TYPE]: string } = {
  [SORT_TYPE.TOP]: 'catalog.sort.values.top',
  [SORT_TYPE.NAME]: 'catalog.sort.values.name',
  [SORT_TYPE.PRICE_UP]: 'catalog.sort.values.priceUp',
  [SORT_TYPE.PRICE_DOWN]: 'catalog.sort.values.priceDown',
};
export const sortFromClientSideToServer: { [key in SORT_TYPE]: FACET_SORT } = {
  [SORT_TYPE.TOP]: FACET_SORT.POPULARITY,
  [SORT_TYPE.NAME]: FACET_SORT.NAME,
  [SORT_TYPE.PRICE_UP]: FACET_SORT.PRICE,
  [SORT_TYPE.PRICE_DOWN]: FACET_SORT.PRICE,
};
export const defaultCatalogPage: CatalogPageData = {
  id: '',
  title: '',
  decName: '',
  products: [],
  filters: [],
  sort: {
    value: '',
    options: [],
  },
  viewType:
    process.env.NUXT_THEME === THEME.THIRTY_SIX_SIX
      ? ProductCardViewType.ROW
      : ProductCardViewType.GRID,
  breadcrumbs: [],
  pagination: {
    currentPage: 1,
    totalPages: 1,
  },
  popularManufacturers: [],
  certificates: [],
  subsections: [],
  textBlock: '',
  totalProducts: 0,
  seoText: '',
  seoTextBaseRegion: '',
  redirect: '',
  seoH1: '',
  initialQuery: '',
  fixedQuery: '',
  minPrice: 0,
};

export interface CatalogPageData {
  id: string;
  title: string;
  products: ProductCardData[];
  filters: CatalogFilterType[];
  sort: CatalogSortParams;
  viewType: ProductCardViewType;
  breadcrumbs: BreadcrumbFromServer[];
  pagination: AbstractPagination;
  popularManufacturers?: ProductTagProp[];
  subsections: ProductTagProp[];
  certificates?: FileFromServer[];
  textBlock?: string;
  totalProducts: number;
  decName?: string;
  seoText?: string;
  seoTextBaseRegion?: string;
  seoH1?: string;
  minPrice?: number;
  redirect?: string;
  initialQuery?: string;
  fixedQuery?: string;
  attributes?: ProductAttributeFromServer[];
}

export interface CatalogSortParams {
  value: FormSelectValue;
  options: FormSelectOption[];
}

export enum CatalogPageQueryKey {
  text = 'text',
  page = 'page',
  sort = 'sort',
  desc = 'desc',
}

export enum FACET_TYPE {
  STRING = 'STRING',
  NUMBER = 'NUMBER',
  RANGE = 'RANGE',
}

export interface AttributeDto {
  name: string;
  code: string;
  values: {
    name: string;
    amount: number;
    selected?: boolean;
    seoFacet?: string;
  }[];
}

interface AttributeNumberDto extends AttributeDto {
  max: number;
  min: number;
}

interface Facet<T = FACET_TYPE> {
  type: T;
}

interface FacetString extends Facet<FACET_TYPE.STRING> {
  attributes: AttributeDto[];
}

interface FacetNumber extends Facet<FACET_TYPE.NUMBER> {
  attributes: AttributeNumberDto[];
}

interface FacetRange extends Facet<FACET_TYPE.RANGE> {
  attributes: AttributeNumberDto[];
}

export type FacetResponse = FacetString | FacetNumber | FacetRange;

export type CatalogPageApiResponse = AbstractApiBody<
  | SearchResponseProductSearchDto
  | AlphabetCatalogPageResponse
  | ProductCategoryResponse,
  CatalogPageData
>;
