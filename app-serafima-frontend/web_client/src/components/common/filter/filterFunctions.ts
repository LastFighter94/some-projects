import dayjs from 'dayjs';
import {
  CheckboxesValue,
  FiltersInfo,
  FiltersStateType,
} from 'components/common/filter/models';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(isBetween);

export type FnArguments = {
  item: { [key: string]: string | number | boolean | null | string[] };
  filterKey: string;
  itemKey: string;
  filters: FiltersStateType;
  itemsArrElementKey: string; // Assuming this is used elsewhere; if not, consider removing it.
};

function functionTypeOne({
  item,
  filterKey,
  itemKey,
  filters,
}: FnArguments): boolean {
  const filterValues = filters[filterKey] as string[];

  // If there are no filter values, return true
  if (filterValues.length === 0) return true;

  // Check if any filter value matches the item key value
  return filterValues.includes(item[itemKey] as string);
}

function functionTypeTwo({ item, filterKey, filters }: FnArguments): boolean {
  const filterData = filters[filterKey];
  if (typeof filterData !== 'string') return false;

  const itemValueToCompare = item[filterKey] as string;
  if (itemValueToCompare === undefined) console.error('error');
  // Use the key to access the property of the first object in the array
  return itemValueToCompare?.toLowerCase().includes(filterData.toLowerCase());
}

const functionTypeThree = functionTypeOne;

function functionTypeFour({
  item,
  filterKey,
  itemKey,
  filters,
}: FnArguments): boolean {
  const filterData = filters[filterKey] as boolean;
  const itemValueToCompare = item[itemKey] as boolean;

  if (filterData === null) return true;
  return itemValueToCompare === filterData;
}

// /   dateKey: 'completion_date' | 'file_creation_date',
function functionTypeFive({
  item,
  filterKey,
  itemKey,
  filters,
}: FnArguments): boolean {
  const filterData = filters[filterKey] as
    | { from: string; to: string }
    | string;
  if (filterData === '') return true;

  let fromDate: dayjs.Dayjs | null = null;
  let toDate: dayjs.Dayjs | null = null;

  if (typeof filterData === 'string') {
    fromDate = dayjs(filterData, 'YYYY/MM/DD');
  } else if (filterData && typeof filterData === 'object') {
    fromDate = dayjs(filterData.from, 'YYYY/MM/DD');
    toDate = dayjs(filterData.to, 'YYYY/MM/DD');
  }

  // либо другой формат - в зависимости от того какая строка с backend летит
  const itemDate = dayjs(item[itemKey] as string, 'DD.MM.YYYY');

  return toDate
    ? itemDate.isBetween(fromDate, toDate, 'day', '[]')
    : itemDate.isSame(fromDate, 'day');
}

// суть - значения в фильтрах [1,2,3], допустим, значение по факту [3,4] - мы проверяем есть ли совпадения
// например - у пользователя несколько ролей [1,2,3,4], мы выбираем в фильтрах роли 3, 4 - те пользователи
// у которых есть роли 3 и 4 выводятся в фильтре
function functionTypeSix({
  item,
  filterKey,
  itemKey,
  filters,
  itemsArrElementKey,
}: FnArguments): boolean {
  const fVal = filters[filterKey] as never[];
  if (fVal.length === 0) return true;

  const itemValueToCompare = item[itemKey] as never[];
  const stringArr = itemValueToCompare?.map((i) =>
    String(i[itemsArrElementKey]),
  );

  return fVal.some((i: string) => stringArr.includes(i));
}

function functionTypeSeven({
  item,
  filterKey,
  itemKey,
  filters,
}: FnArguments): boolean {
  const fVal = filters[filterKey] as CheckboxesValue[];
  if (fVal.length === 0) return true;
  const itemValueToCompare = item[itemKey] as never;
  return fVal.some((i) => i.value.includes(itemValueToCompare));
}

const falseReturnFn = () => false;

export const filterFunctions = [
  falseReturnFn, // 0 индекс - делаем mock
  functionTypeOne, // Filter function for type 1
  functionTypeTwo, // Filter function for type 2
  functionTypeThree, // Filter function for type 3
  functionTypeFour, // Filter function for type 4
  functionTypeFive, // Filter function for type 5
  functionTypeSix, // Filter function for type 6
  functionTypeSeven, // Filter function for type 7
];

export const makeFilters = (
  items: { [key: string]: string | number | boolean | null | string[] }[],
  filtersInfoArr: FiltersInfo,
  filters: FiltersStateType,
) =>
  items
    .map((item) => {
      const i = { ...item };
      const res = filtersInfoArr.every((f) =>
        // filterFunctions[f.type](i, f.filterKey, f.itemKey, filters),
        filterFunctions[f.type]({
          item: i,
          filterKey: f.filterKey,
          itemKey: f.itemKey,
          filters,
          itemsArrElementKey: f.itemsArrElementKey,
        }),
      );

      if (res) return i;
      return undefined;
    })
    .filter((i) => i !== undefined);
