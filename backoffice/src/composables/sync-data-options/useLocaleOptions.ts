import { ref } from 'vue';
import { fetchDictionaryOptions } from '@/composables/sync-data-options/base.ts';
import api from '@/api';
import type { DictionaryParams, FormSelectOption } from '@/components/form/select/model.ts';

export function useLocaleOptions() {
  const isLoadingLocale = ref(false);
  const localeOptions = ref<Array<FormSelectOption>>([]);

  function fetchLocaleOptions(params?: DictionaryParams) {
    return fetchDictionaryOptions(
      api.locale.locale.getLocales(1, 1000),
      (item) => ({
        label: `${item.countryId} - ${item.baseStoreId}`,
        value: params?.keyValue ? params?.keyValue(item) : item.locale as string,
        data: item,
      }),
      localeOptions,
      isLoadingLocale,
    );
  }

  return {
    isLoadingLocale,
    localeOptions,
    fetchLocaleOptions,
  };
}
