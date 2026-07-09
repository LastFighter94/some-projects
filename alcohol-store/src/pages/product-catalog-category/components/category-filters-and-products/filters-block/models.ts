// import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';

// const catalogFiltersStore = useCatalogFiltersStore();

import type { CatBreadCrumb } from '~/entities/breadCrumbStore/model/store-model.ts';

export enum filterTypes {
  number = 'NUMBER',
  price = 'price',
  toggle = 'toggle',
  STRING = 'STRING',
  checkboxesTree = 'checkboxesTree',
}

export type CheckBoxFilterValue = {
  label: string;
  value: number | string;
  count: number;
  selected: boolean; // обязательное поле
};

export type CheckBoxFilterValueTree = Omit<CheckBoxFilterValue, 'selected'> & {
  subItems: CheckBoxFilterValue[];
};

export type FilterInfoCommon = {
  filterName: string;
  code: string;
  itemKey: string;
  showState: boolean;
  searchFilterValue: string;
  isAbleToSearch: boolean;
};

export type priceValue = {
  label: string;
  from: number;
  to: number;
  value: number;
  count: number;
};

export type toggleValue = {
  label: string;
  keyValue: string;
};

export type FilterInfoTypePrice = {
  filterName: string;
  filterType: filterTypes.price;
  values: priceValue[];
  showState: boolean;
  minValue: number;
  maxValue: number;
};

export type FilterInfoTypeToggle = {
  filterName: string;
  filterType: filterTypes.toggle;
  values: toggleValue[];
  showState: boolean;
};

export type FiltersInfoTypeCheckboxes = FilterInfoCommon & {
  filterType: filterTypes.STRING;
  values: CheckBoxFilterValue[];
  selectedValues: (number | string)[];
};

export type FiltersInfoTypeCheckboxesTree = FilterInfoCommon & {
  filterType: filterTypes.checkboxesTree;
  values: CheckBoxFilterValueTree[];
  selectedValues: (number | string)[];
};

export type FiltersInfo =
  | FilterInfoTypePrice
  | FilterInfoTypeToggle
  | FiltersInfoTypeCheckboxes
  | FiltersInfoTypeCheckboxesTree;

// getMenuItems - возможно есть аналогии
export const mockCategoryBreadCrumbs: CatBreadCrumb[] = [
  { name: 'Вино', url: 'wine' },
  { name: 'Шампанское и игристое', url: 'champagne-and-sparkling-wines' },
  { name: 'Крепкий алкоголь', url: '-' },
  { name: 'Слабоалкогольные напитки', url: 'low-alcohol' },
  { name: 'Безалкогольные напитки', url: '-' },
  { name: 'Продукты', url: 'food' },
  { name: 'Посуда', url: 'posuda' },
  { name: 'Табачная продукция', url: 'tabac' },
  { name: 'Акции', url: '' },
];
