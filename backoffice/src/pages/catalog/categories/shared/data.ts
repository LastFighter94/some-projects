import api from '@/api';
import { TabItem } from '@/components/ui/tabs/model.ts';
import { FormSelectOption } from '@/components/form/select/model.ts';

export async function fetchRootCategories() {
  let rootCategories: Array<TabItem | FormSelectOption> = ([]);

  try {
    const { data: { items } } = await api.category.categorySearch.getAllRoots();

    rootCategories = (items || []).map((item) => ({
      label: item.name as string,
      value: item.id as string,
    }));
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  }

  return rootCategories;
}
