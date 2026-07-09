import { ref } from 'vue';
import { fetchDictionaryOptions } from '@/composables/sync-data-options/base.ts';
import api from '@/api';
import type { FormSelectOption } from '@/components/form/select/model.ts';
import { AttributePageSearchRequest } from '@/api/generated/product';

export function useAttributeOptions(attributePageSearchRequest?: Partial<AttributePageSearchRequest>) {
  const isLoadingAttribute = ref(false);
  const attributeOptions = ref<Array<FormSelectOption>>([]);
  const params = attributePageSearchRequest || {};

  function fetchAttributeOptions() {
    return fetchDictionaryOptions(
      api.product.attribute.search({
        ...params,
        page: 1,
        size: 1000,
      }),
      (item) => ({
        label: item.name as string,
        value: item.id as string,
        data: item,
      }),
      attributeOptions,
      isLoadingAttribute,
    );
  }

  return {
    isLoadingAttribute,
    attributeOptions,
    fetchAttributeOptions,
  };
}
