import { ref } from 'vue';
import { fetchDictionaryOptions } from '@/composables/sync-data-options/base.ts';
import api from '@/api';
import type { FormSelectOption } from '@/components/form/select/model.ts';

export function useCancelReasonOptions() {
  const isLoadingCancelReason = ref(false);
  const cancelReasonOptions = ref<Array<FormSelectOption>>([]);

  function fetchCancelReasonOptions() {
    return fetchDictionaryOptions(
      api.administration.cancel.findPage4({ page: 1, size: 1000 }),
      (item) => {
        const locales = item.locales?.map((item) => `${item?.countryId} - ${item?.baseStoreId}`).join(';');

        return {
          label: `${item.name as string} ${locales}`,
          value: String(item.code) as string,
        };
      },
      cancelReasonOptions,
      isLoadingCancelReason,
    );
  }

  return {
    isLoadingCancelReason,
    cancelReasonOptions,
    fetchCancelReasonOptions,
  };
}
