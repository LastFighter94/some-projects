import { AxiosResponse, CancelToken, CancelTokenSource } from 'axios';
import { computed, onMounted, Ref, ref, watch } from 'vue';
import throttle from 'lodash/throttle';
import {
  FormSelectMultiValue,
  FormSelectOption,
  FormSelectValue, SelectValue,
  UseAsyncOptionValues,
} from '@/components/form/select/model.ts';
import { CustomPageable } from '@/api/generated/locale';
import api from '@/api';

type PageDTO<T> = {items?: Array<T>, pageable?: CustomPageable}
type Request<T> = Promise<AxiosResponse<PageDTO<T>, any>>
type Callback<T> = (item: T) => FormSelectOption

export async function baseFetchData<T>(request: Request<T>, cb: Callback<T>): Promise<Array<FormSelectOption>> {
  let options: Array<FormSelectOption> = [];

  try {
    const { data } = await request;

    options = (data.items || []).reduce((acc, item) => {
      const optionItem = cb(item);

      acc.push(optionItem);

      return acc;
    }, [] as Array<FormSelectOption>);
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);
  }

  return options;
}

type RequestById<T> = Promise<AxiosResponse<Array<T>, any>>

export async function baseFetchDataByIds<T>(request: RequestById<T>, cb: Callback<T>): Promise<Array<FormSelectOption>> {
  const options: Array<FormSelectOption> = [];

  try {
    const { data } = await request;

    data.forEach((item) => {
      options.push(cb(item) as FormSelectOption);
    });
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);
  }

  return options;
}

type ListRequest<T> = (page: number, size: number, search: string | undefined, cancelToken: CancelToken) => Request<T>
type IdsRequest<T> = (ids: Array<any>) => RequestById<T>

/**
 * Базовый метод - для асинхронной подгрузки options для компонента formSelect
 * @param refValue
 * @param search
 * @param listRequest
 * @param idsRequest
 * @param formOptionsCallback
 * @param excludeValues
 */
export function baseUseOptions<T>(
  refValue: Ref<FormSelectMultiValue | FormSelectValue>,
  search: Ref<string>,
  listRequest: ListRequest<T>,
  idsRequest: IdsRequest<T>,
  formOptionsCallback: Callback<T>,
  excludeValues: Array<SelectValue>,
): UseAsyncOptionValues {
  const mapAsyncOptions = ref(new Map());
  // список доступных опций
  const asyncOptions = ref<Array<FormSelectOption>>([]);
  // опции которые выбранны пользователем
  const selectedOptions = ref<Map<FormSelectOption['value'], FormSelectOption>>(new Map());
  const isAsyncLoading = ref(false);
  let page = 0;
  const limit = 15;
  let isFinishedOptions = false;
  let ajaxRequest: CancelTokenSource | null = null;
  let filterSearch: string | undefined;
  const localExcludeValues = ref(excludeValues);

  const filteredOptions = computed(() => {
    const exclude = localExcludeValues.value || [];
    return asyncOptions.value.filter((option) => !exclude.includes(option.value));
  });

  watch(refValue, () => {
    getSelectedOptions();
  });

  watch(search, throttle(async (newSearch) => {
    isFinishedOptions = false;
    page = 0;
    filterSearch = newSearch;
    await asyncFetchData();

    if (!newSearch) {
      mergeSelectedOptions();
    }
  }, 600, { leading: true }));

  onMounted(async () => {
    await asyncFetchData();

    if (Array.isArray(refValue.value) && refValue.value.length) {
      getSelectedOptions();
    } else if (!Array.isArray(refValue.value) && refValue.value) {
      getSelectedOptions();
    }
  });

  // получим выбранные значения
  async function getSelectedOptions() {
    if (!refValue.value) {
      selectedOptions.value.clear();
      return;
    }

    const ids: Array<string> = (Array.isArray(refValue.value) ? refValue.value : [refValue.value as string]) as unknown as Array<string>;

    if (!ids.length) {
      selectedOptions.value.clear();
      return;
    }

    // запросить значения
    const newOptions = await baseFetchDataByIds(idsRequest(ids), formOptionsCallback);

    if (newOptions.length) {
      newOptions.forEach((option) => {
        selectedOptions.value.set(option.value, option);
      });

      mergeSelectedOptions();
    }
  }

  // добавим выбранные опции - если их нет в основном списке
  function mergeSelectedOptions() {
    // eslint-disable-next-line no-restricted-syntax
    for (const option of selectedOptions.value.values()) {
      if (!mapAsyncOptions.value.has(option.value)) {
        mapAsyncOptions.value.set(option.value, option);
        asyncOptions.value.push(option);
      }
    }
  }

  async function asyncFetchData() {
    if (isFinishedOptions) {
      return;
    }

    page += 1;

    if (ajaxRequest) {
      ajaxRequest.cancel();
    }

    ajaxRequest = api.getCancelToken();

    isAsyncLoading.value = true;

    const newOptions = await baseFetchData(
      listRequest(page, limit, filterSearch, (ajaxRequest as CancelTokenSource).token),
      formOptionsCallback,
    );

    isAsyncLoading.value = false;

    isFinishedOptions = Boolean(page > 1 && newOptions.length === 0);

    if (page <= 1) {
      mapAsyncOptions.value.clear();
    }

    newOptions.forEach((option) => {
      if (!mapAsyncOptions.value.has(option.value)) {
        mapAsyncOptions.value.set(option.value, option);
      }
    });

    asyncOptions.value = [];
    // eslint-disable-next-line no-restricted-syntax
    for (const option of mapAsyncOptions.value.values()) {
      asyncOptions.value.push(option);
    }
  }

  function setExcludeValues(excludeValues: Array<SelectValue>) {
    // console.log('setExcludeValues', excludeValues);
    localExcludeValues.value = excludeValues;
  }

  return {
    asyncOptions: filteredOptions,
    isAsyncLoading,

    asyncFetchData,
    setExcludeValues,
  };
}
