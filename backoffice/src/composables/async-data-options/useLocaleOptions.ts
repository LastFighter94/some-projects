import { Ref } from 'vue';
import { CancelToken } from 'axios';
import {
  FormSelectMultiValue,
  FormSelectValue,
  SelectValue,
  UseAsyncOptionValues,
  DictionaryParams,
} from '@/components/form/select/model.ts';
import { baseUseOptions } from '@/composables/async-data-options/model.ts';
import api from '@/api';
import { LocaleResponseDto } from '@/api/generated/locale';

export function useLocaleOptions(refValue: Ref<FormSelectMultiValue | FormSelectValue>, search: Ref<string>, excludeValues: Array<SelectValue>, params?: DictionaryParams) : UseAsyncOptionValues {
  const fetchData = (page: number, size: number, search: string | undefined, cancelToken: CancelToken) => {
    return api.locale.locale.getLocales(page, size, search, undefined, undefined, undefined, {
      cancelToken,
    });
  };

  const fetchByIds = (ids: Array<string>) => {
    return api.locale.locale.getLocalesByIds(ids);
  };

  const formOptions = (item: LocaleResponseDto) => ({
    label: `${item.countryId} - ${item.baseStoreId}`,
    value: params?.keyValue ? params?.keyValue(item) : item.locale as string,
    data: item,
  });

  return baseUseOptions(refValue, search, fetchData, fetchByIds, formOptions, excludeValues);
}
