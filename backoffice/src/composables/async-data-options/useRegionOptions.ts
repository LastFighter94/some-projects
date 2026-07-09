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
import { RegionResponseDto } from '@/api/generated/locale';

export function useRegionOptions(refValue: Ref<FormSelectMultiValue | FormSelectValue>, search: Ref<string>, excludeValues: Array<SelectValue>) : UseAsyncOptionValues {
  const fetchData = (page: number, size: number, search: string | undefined, cancelToken: CancelToken) => {
    return api.locale.region.getRegions(page, size, search, undefined, undefined, {
      cancelToken,
    });
  };

  const fetchByIds = (ids: Array<string>) => {
    return api.locale.region.getRegionsByIds(ids);
  };

  const formOptions = (item: RegionResponseDto) => ({
    label: `${item.regionId} - ${item.name}`,
    value: item.regionId as string,
    data: item,
  });

  return baseUseOptions(refValue, search, fetchData, fetchByIds, formOptions, excludeValues);
}
