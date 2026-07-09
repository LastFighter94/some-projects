import { ref } from 'vue';
import { fetchDictionaryOptions } from '@/composables/sync-data-options/base.ts';
import api from '@/api';
import type { FormSelectOption } from '@/components/form/select/model.ts';

export function useExternalSystemOptions() {
  const isLoadingExternalSystem = ref(false);
  const externalSystemOptions = ref<Array<FormSelectOption>>([]);

  function fetchExternalSystemOptions() {
    return fetchDictionaryOptions(
      api.locale.externalSystem.findAll5({ page: 1, size: 1000, filters: {} }),
      (item) => ({
        label: item.value as string,
        value: String(item.id) as string,
      }),
      externalSystemOptions,
      isLoadingExternalSystem,
    );
  }

  return {
    isLoadingExternalSystem,
    externalSystemOptions,
    fetchExternalSystemOptions,
  };
}
