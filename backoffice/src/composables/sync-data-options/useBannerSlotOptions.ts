import { ref } from 'vue';
import { fetchDictionaryOptions } from '@/composables/sync-data-options/base.ts';
import api from '@/api';
import type { FormSelectOption } from '@/components/form/select/model.ts';

export function useBannerSlotOptions() {
  const isLoadingBannerSlot = ref(false);
  const bannerSlotOptions = ref<Array<FormSelectOption>>([]);

  function fetchBannerSlotOptions() {
    return fetchDictionaryOptions(
      api.cms.bannerSlots.getAllBannerSlots({ page: 1, size: 1000 }),
      (item) => ({
        label: item.name as string,
        value: String(item.code) as string,
      }),
      bannerSlotOptions,
      isLoadingBannerSlot,
    );
  }

  return {
    isLoadingBannerSlot,
    bannerSlotOptions,
    fetchBannerSlotOptions,
  };
}
