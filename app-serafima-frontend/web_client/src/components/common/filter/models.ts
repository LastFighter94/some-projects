export interface RadioInfo {
  label: string;
  value: null | boolean;
}

export interface CheckboxesValue {
  label: string;
  value: string;
}

export interface FiltersInfoTypeOne {
  type: 1;
  filterName: string;
  value: string[];
  valuesDuplicate: CheckboxesValue[];
  values: CheckboxesValue[];
  showState: boolean;
  searchFilterValue: string;
  filterKey: string;
  itemKey: string;
  itemsArrElementKey: string;
}

export interface FiltersInfoTypeTwo {
  type: 2;
  filterName: string;
  value: string;
  showState: boolean;
  filterKey: string;
  itemKey: string;
  itemsArrElementKey: string;
}

export interface FiltersInfoTypeThree {
  type: 3;
  filterName: string;
  value: string[];
  values: CheckboxesValue[];
  showState: boolean;
  filterKey: string;
  itemKey: string;
  itemsArrElementKey: string;
}

export interface FiltersInfoTypeFour {
  type: 4;
  filterName: string;
  value: null | boolean;
  showState: boolean;
  radioInfoArr: RadioInfo[];
  filterKey: string;
  itemKey: string;
  itemsArrElementKey: string;
}

export interface FiltersInfoTypeFive {
  type: 5;
  filterName: string;
  value: { from: string; to: string } | string;
  showState: boolean;
  filterKey: string;
  itemKey: string;
  showCalendarState: boolean;
  dateValue: { from: string; to: string } | string;
  dateOutput: string;
  itemsArrElementKey: string;
}

export interface FiltersInfoTypeSix {
  type: 6;
  filterName: string;
  value: string[];
  values: CheckboxesValue[];
  showState: boolean;
  filterKey: string;
  itemKey: string;
  itemsArrElementKey: string;
}

export interface FiltersInfoTypeSeven {
  type: 7;
  filterName: string;
  value: string[];
  valuesDuplicate: CheckboxesValue[];
  values: CheckboxesValue[];
  selectedFilterValues: CheckboxesValue[];
  showState: boolean;
  searchFilterValue: string;
  filterKey: string;
  itemKey: string;
  itemsArrElementKey: string;
}

export type FilterValue =
  | string
  | boolean
  | string[]
  | { from: string; to: string }
  | CheckboxesValue[]
  | null;

export interface FiltersStateType {
  [key: string]: FilterValue;
}

export type FiltersInfo = (
  | FiltersInfoTypeOne
  | FiltersInfoTypeTwo
  | FiltersInfoTypeThree
  | FiltersInfoTypeFour
  | FiltersInfoTypeFive
  | FiltersInfoTypeSix
  | FiltersInfoTypeSeven
)[];
