export enum TitleColors {
  default = 'default',
  green = 'green',
}

export enum FilterItemEvents {
  changeRange = 'changeRange',
  updateSumValueFrom = 'updateSumValueFrom',
  updateSumValueTo = 'updateSumValueTo',
  toggleShowAll = 'toggleShowAll',
  toggleShowLess = 'toggleShowLess',
  selectFilter = 'selectFilter',
  clickTitle = 'clickTitle',
}
export enum FilterMenuEvents {
  clearAll = 'clearAll',
}

export interface Identifiable<T = number> {
  id: T;
}
export interface CatalogFilterItemType extends Identifiable {
  name: string;
  count: string | number;
  checked?: boolean;
  disabled?: boolean;
  seoFacet?: string;
}

export interface CatalogFilterSelectedItem extends CatalogFilterItemType {
  filterId: number | string;
}
export interface CatalogSelectedFilterItem {
  name: string | number;
  value: string;
  checked: boolean;
  seoFacet?: string;
}
export interface CatalogChangedRangeFilterItem {
  code: string;
  valueFrom: number;
  valueTo: number;
  selected: boolean;
}

export interface CatalogFilterItemSumType {
  placeholderTo: string;
  placeholderFrom: string;
  valueTo: number | string;
  valueFrom: number | string;
  min: number;
  max: number;
  selected: boolean;
}

export interface CatalogFilterType extends Identifiable<string | number> {
  name: string;
  type: string;
  sum?: CatalogFilterItemSumType;
  items?: CatalogFilterItemType[];
}

export enum CATALOG_FILTER_ITEM_ENUM {
  PRICE = 'Цена',
}
