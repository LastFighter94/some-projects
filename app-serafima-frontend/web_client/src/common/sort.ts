import { computed, Ref } from 'vue';

export type SortDirection = 'up' | 'down' | 'default';

export interface SortColumnsStatuses {
  [key: string]: SortDirection;
}

interface Row {
  [key: string]: string | number | null | object;
}

export interface ISortByKeyObject {
  [key: string]: string | number | null;
}
//
export function useSortedRows(
  rows: Ref<Row[]>, // Реактивный массив строк
  sortKeys: Ref<string[]>, // Реактивный массив ключей сортировки
  sortColumnsStatuses: Ref<SortColumnsStatuses>, // Реактивный объект статусов сортировки
) {
  return computed(() => {
    let data = [...rows.value];

    let nullData: Row[] = [];

    if (sortKeys.value.length > 0) {
      nullData = sortKeys.value
        .map(
          (key) =>
            data.filter((i) => {
              if (i) {
                return i[key] === null;
              }
              return undefined;
            }), // Filter out null values for each key
        )
        .flat()
        .filter((i) => i !== undefined);

      data = sortKeys.value
        .map(
          (key) =>
            data.filter((i) => {
              if (i) {
                return i[key] !== null;
              }
              return i;
            }), // Filter out null values for each key
        )
        .flat(); // Flatten the array if needed

      sortKeys.value.forEach((key) => {
        const direction = sortColumnsStatuses.value[key];
        data.sort((a, b) => {
          if (!a || !b) return 0;
          const x = direction === 'down' ? b[key] : a[key];
          const y = direction === 'down' ? a[key] : b[key];

          // Проверяем, является ли значение датой в формате 'DD.MM.YYYY'
          if (typeof x === 'string' && typeof y === 'string') {
            const xDate = Date.parse(x.split('.').reverse().join('-')); // Преобразуем в формат YYYY-MM-DD
            const yDate = Date.parse(y.split('.').reverse().join('-'));
            // Если обе строки являются корректными датами
            if (!Number.isNaN(xDate) && !Number.isNaN(yDate))
              return xDate - yDate;
            return x.localeCompare(y); // Если не даты, сравниваем как строки
          }

          if (typeof x === 'number' && typeof y === 'number') return x - y;
          return 0;
        });
      });

      return data
        .concat(nullData)
        .filter(
          (i, index, self) => index === self.findIndex((t) => t.id === i.id),
        );
    }
    return data;
  });
}

export const sortAlphabeticallyByKey = (
  array: ISortByKeyObject[],
  key: string,
) =>
  array.sort((a, b) => {
    const { [key]: aKey } = a;
    const { [key]: bKey } = b;
    const lowerA = aKey ? String(aKey).toLowerCase() : null;
    const lowerB = bKey ? String(bKey).toLowerCase() : null;

    if (!lowerA && !bKey) {
      return 0;
    }

    if (!lowerA || (lowerA && lowerB && lowerA < lowerB)) {
      return -1;
    }
    if (!lowerB || (lowerA && lowerB && lowerA > lowerB)) {
      return 1;
    }

    return 0;
  });
