import {
  type ProductCategoryResponse,
  type FacetDto,
  type selectedFilterChipArrValue,
} from '~/entities/catalog/model/endpoint-response.ts';
import type { sortVal } from '~/pages/product-catalog-category/models.ts';
import { type ProductFromList } from '~/entities/product/model/server-model.ts';

export enum categoryNames {
  wine = 'Вино',
  products = 'Продукты',
  teaAndCoffee = 'Чай и кофе',
  cognac = 'Коньяк',
  vodka = 'Водка',
}

// type FacetValue = (string | number)[] | { min: number; max: number };

// модели описываем в отдельном файле model.ts
export interface IState {
  categoryName: (typeof categoryNames)[keyof typeof categoryNames]; // автоматически все значения enum
  categoryProductsNumber: number;
  isShowMobilePopupOptions: boolean;
  mobilePopupOptions: { value: string; label: string }[];
  mobilePopupOptionsName: string;
  isProductsGridDisplay: boolean;
  facetResponse: Array<FacetDto>;
  selectedFacets: Record<string, Record<string, any>>;
  // selectedFacets: Record<string, Record<string, (string | number)[]>>; // old
  // selectedFacets: Record<string, Record<string, FacetValue>>; // correct new, but TYPE GUARD everywhere needed
  currentPage: number;
  totalPages: number;
  sizePerPage: number;
  categoryProductsBeingFetchedNum: number;
  categoryInfoObj: ProductCategoryResponse | null;
  sortVal: sortVal | null;
  selectedFilterChipArrValue: selectedFilterChipArrValue[];
  isDisplayMobileFilters: boolean;
  productsArr: ProductFromList[];
}
