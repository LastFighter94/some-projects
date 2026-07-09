import { ref } from 'vue';
import { fetchDictionaryOptions } from '@/composables/sync-data-options/base.ts';
import api from '@/api';
import type { FormSelectOption } from '@/components/form/select/model.ts';

export function useAttributeGroupOptions() {
  const isLoadingAttributeGroups = ref(false);
  const attributeGroupOptions = ref<Array<FormSelectOption>>([]);

  function fetchAttributeGroupOptions() {
    return fetchDictionaryOptions(
      api.product.attributeGroup.search1({
        page: 1,
        size: 1000,
      }),
      (item) => ({
        label: item.name as string,
        value: item.id as string,
      }),
      attributeGroupOptions,
      isLoadingAttributeGroups,
    );
  }

  return {
    isLoadingAttributeGroups,
    attributeGroupOptions,
    fetchAttributeGroupOptions,
  };
}
