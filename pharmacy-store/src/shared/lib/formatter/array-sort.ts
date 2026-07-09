/*
 * сортировка
 * extractor - название колонки (если это массив объектов)
 * reverse - default=false сортировать в обратном порядке
 * */
export function arraySort<T extends Record<string, any>>(
  items: Array<T>,
  extractor: keyof T,
  reverse = false,
) {
  return items.sort((a, b) =>
    reverse
      ? b[extractor].localeCompare(a[extractor])
      : a[extractor].localeCompare(b[extractor]),
  );
}
