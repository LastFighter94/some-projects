import { ref } from 'vue';
import { fetchDictionaryOptions } from '@/composables/sync-data-options/base.ts';
import api from '@/api';
import type { FormSelectOption } from '@/components/form/select/model.ts';

export function useStorehouseBrandOptions() {
  const isLoadingStorehouseBrandOptions = ref(false);
  const storehouseBrandOptions = ref<Array<FormSelectOption>>([]);

  function fetchStorehouseBrandOptions() {
    return fetchDictionaryOptions(
      api.locale.storehouseBrand.getAllBrands(),
      (item) => ({
        label: item.name as string,
        value: Number(item.id),
      }),
      storehouseBrandOptions,
      isLoadingStorehouseBrandOptions,
    );
  }

  return {
    isLoadingStorehouseBrandOptions,
    storehouseBrandOptions,
    fetchStorehouseBrandOptions,
  };
}
