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
import { StoreResponseDto } from '@/api/generated/locale';

export function useStoreOptions(refValue: Ref<FormSelectMultiValue | FormSelectValue>, search: Ref<string>, excludeValues: Array<SelectValue>) : UseAsyncOptionValues {
  const fetchData = (page: number, size: number, search: string | undefined, cancelToken: CancelToken) => {
    return api.locale.store.getStorehouses(page, size, search, undefined, undefined, undefined, {
      cancelToken,
    });
  };

  const fetchByIds = (ids: Array<string>) => {
    return api.locale.store.getStoresByIds(ids as unknown as Set<string>);
  };

  const formOptions = (item: StoreResponseDto) => ({
    label: `${item.storeId} - ${item.name}`,
    value: item.storeId as string,
    data: item,
  });

  // @ts-ignore
  return baseUseOptions(refValue, search, fetchData, fetchByIds, formOptions, excludeValues);
}
