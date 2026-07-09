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
import { ProductSearchDto } from '@/api/generated/product';

export function useProductRootOptions(refValue: Ref<FormSelectMultiValue | FormSelectValue>, search: Ref<string>, excludeValues: Array<SelectValue>) : UseAsyncOptionValues {
  const fetchData = (page: number, size: number, search: string | undefined, cancelToken: CancelToken) => {
    const params = {
      page,
      size,
      q: search,
    };

    return api.product.product.findAll1(params, {
      cancelToken,
    });
  };

  const fetchByIds = (ids: Array<string>) => {
    return api.product.product.getByIds(ids);
  };

  const formOptions = (item: ProductSearchDto) => ({
    label: item.name,
    value: item.rootId as string,
    data: item,
  });

  return baseUseOptions(refValue, search, fetchData, fetchByIds, formOptions, excludeValues);
}
