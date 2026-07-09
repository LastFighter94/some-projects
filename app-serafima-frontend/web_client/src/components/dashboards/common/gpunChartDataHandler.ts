import { GpunBaseType } from 'src/api/gpun/models';

export function getLabels(data: GpunBaseType[]) {
  return data
    ?.filter((el) => el?.category?.id === data[0]?.category?.id)
    ?.map((item) => item.date);
}

export function getDateset(
  data: GpunBaseType[],
  id: number,
): Array<number | null> {
  return data
    ?.filter((el) => el?.category?.id === id)
    .map((el) => el?.value ?? null);
}

export function getMonitoring(data: GpunBaseType[]) {
  return data?.[0]?.monitoring?.full_name;
}

export function getDatesetLabel(data: GpunBaseType[], id: number): string {
  return (
    data?.find((el) => el?.category?.id === id)?.category.category_name ?? ''
  );
}

export function getCategories(data: GpunBaseType[]) {
  return Array.from(
    new Map(data.map((item) => [item.category.id, item.category])).values(),
  );
}

export function getSortedCategories(
  data: GpunBaseType[],
  priorityCategories = [] as string[],
) {
  const uniqueCategories = getCategories(data);

  const sortedCategories = uniqueCategories.sort((a, b) => {
    const aName = a.category_name.toLowerCase();
    const bName = b.category_name.toLowerCase();

    const aPriorityIndex = priorityCategories.findIndex(
      (category) => category.toLowerCase() === aName,
    );
    const bPriorityIndex = priorityCategories.findIndex(
      (category) => category.toLowerCase() === bName,
    );

    if (aPriorityIndex !== -1 && bPriorityIndex !== -1) {
      return aPriorityIndex - bPriorityIndex;
    }

    if (aPriorityIndex !== -1) return -1;
    if (bPriorityIndex !== -1) return 1;

    return a.id - b.id;
  });

  return sortedCategories;
}
