import { ref } from 'vue';
import { fetchDictionaryOptions } from '@/composables/sync-data-options/base.ts';
import api from '@/api';
import type { FormSelectOption } from '@/components/form/select/model.ts';

export function useLabelOptions() {
  const isLoadingLabels = ref(false);
  const labelOptions = ref<Array<FormSelectOption>>([]);

  function fetchLabelOptions() {
    return fetchDictionaryOptions(
      api.locale.label.findAll3({ page: 1, size: 1000, filters: {} }),
      (item) => ({
        label: item.name as string,
        value: String(item.id) as string,
      }),
      labelOptions,
      isLoadingLabels,
    );
  }

  return {
    isLoadingLabels,
    labelOptions,
    fetchLabelOptions,
  };
}
