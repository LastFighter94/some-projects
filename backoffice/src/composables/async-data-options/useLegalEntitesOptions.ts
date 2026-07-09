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
import { LegalEntityDto } from '@/api/generated/locale';

export function useLegalEntitiesOptions(refValue: Ref<FormSelectMultiValue | FormSelectValue>, search: Ref<string>, excludeValues: Array<SelectValue>) : UseAsyncOptionValues {
  const fetchData = (page: number, size: number, search: string | undefined, cancelToken: CancelToken) => {
    return api.locale.legalEntites.getLegalEntities(page, size, search, undefined, {
      cancelToken,
    });
  };

  const fetchByIds = (ids: Array<string>) => {
    return api.locale.legalEntites.getLegalEntitiesById(ids);
  };

  const formOptions = (item: LegalEntityDto) => ({
    label: item.name as string,
    value: item.legalEntityId as string,
    data: item,
  });

  return baseUseOptions(refValue, search, fetchData, fetchByIds, formOptions, excludeValues);
}
