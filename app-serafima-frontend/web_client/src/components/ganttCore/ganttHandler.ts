import dayjs from 'dayjs';
import { GanttItem } from 'src/api/models';
import { extractKPNumber } from 'src/components/kanban/dataHandler';

export function getKPItemsValue(name: string) {
  const order = [
    'Земельный отвод',
    'График строительства КП и коммуникаций',
    'График строительства скважин',
    'Временные решения',
    'Обустройство кустовой площадки',
    'Водовод',
    'Нефтегазопровод',
  ].map((el) => el.toLowerCase());
  const index = order.indexOf(name.toLowerCase());
  return index === -1 ? 999 : index;
}

export function sortItemsByParentChild(items: GanttItem[]): GanttItem[] {
  // Создаем мапу для быстрого доступа к элементам по id
  const itemMap = new Map<number, GanttItem[]>();

  const itemsSorted = items.sort((a, b) => {
    const aN = extractKPNumber(a.operation_name) ?? 0;
    const bN = extractKPNumber(b.operation_name) ?? 0;
    if (aN !== bN) {
      return aN > bN ? 1 : -1;
    }

    if (a.level === b.level) {
      const aV = getKPItemsValue(a.operation_name);
      const bV = getKPItemsValue(b.operation_name);
      if (aV !== bV) {
        return aV > bV ? 1 : -1;
      }
      return a.operation_name > b.operation_name ? 1 : -1;
    }
    return a.level - b.level;
  });

  // Создаем мапу для детей каждого элемента
  itemsSorted.forEach((item) => {
    if (!itemMap.has(item.parent_id)) {
      itemMap.set(item.parent_id, []);
    }
    itemMap.get(item.parent_id)?.push(item);
  });

  const result: GanttItem[] = [];

  // Рекурсивно добавляем элементы и их детей в результат
  function addItems(parentId: number | null) {
    if (parentId && itemMap.has(parentId)) {
      // eslint-disable-next-line no-restricted-syntax
      for (const item of itemMap.get(parentId) || []) {
        result.push(item);
        if (parentId !== item.id) addItems(item.id);
      }
    }
  }

  addItems(itemsSorted?.[0]?.parent_id);

  const addedItems = new Set<number>(result.map((el) => el.id));

  itemsSorted.forEach((item) => {
    if (!addedItems.has(item.id)) {
      result.push(item);
    }
  });

  return result;
}

export function getMinDate(
  date1: string | number,
  date2?: string | number | null,
) {
  if (!date2) {
    return date1;
  }
  return dayjs(date1).isBefore(date2) ? date1 : date2;
}

export function getMaxDate(
  date1: string | number,
  date2?: string | number | null,
) {
  if (!date2) {
    return date1;
  }
  return dayjs(date1).isAfter(date2) ? date1 : date2;
}
