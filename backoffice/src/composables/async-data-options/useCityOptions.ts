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
import { CityResponseDto } from '@/api/generated/locale';

export function useCityOptions(refValue: Ref<FormSelectMultiValue | FormSelectValue>, search: Ref<string>, excludeValues: Array<SelectValue>) : UseAsyncOptionValues {
  const fetchData = (page: number, size: number, search: string | undefined, cancelToken: CancelToken) => {
    return api.locale.city.getCities(page, size, search, undefined, {
      cancelToken,
    });
  };

  const fetchByIds = (ids: Array<string>) => {
    return api.locale.city.getCitiesByIds(ids);
  };

  const formOptions = (item: CityResponseDto) => ({
    label: item.name,
    value: item.cityId as string,
    data: item,
  });

  return baseUseOptions(refValue, search, fetchData, fetchByIds, formOptions, excludeValues);
}
