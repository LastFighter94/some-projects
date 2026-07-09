import { Ref } from 'vue';
import { CancelToken } from 'axios';
import {
  FormSelectMultiValue,
  FormSelectValue,
  SelectValue,
  UseAsyncOptionValues,
} from '@/components/form/select/model.ts';
import { baseUseOptions } from '@/composables/async-data-options/model.ts';
import api from '@/api';
import { MetroResponseDto } from '@/api/generated/locale';

export function useMetroOptions(refValue: Ref<FormSelectMultiValue | FormSelectValue>, search: Ref<string>, excludeValues: Array<SelectValue>) : UseAsyncOptionValues {
  const fetchData = (page: number, size: number, search: string | undefined, cancelToken: CancelToken) => {
    return api.locale.metro.getMetros(page, size, search, undefined, {
      cancelToken,
    });
  };

  const fetchByIds = (ids: Array<number>) => {
    return api.locale.metro.getMetrosByIds(ids);
  };

  const formOptions = (item: MetroResponseDto) => ({
    label: item.name,
    value: item.code,
    data: item,
  });

  return baseUseOptions(refValue, search, fetchData, fetchByIds, formOptions, excludeValues);
}
