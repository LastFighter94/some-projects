import { Ref } from 'vue';
import type { FormSelectOption } from '@/components/form/select/model.ts';
import { Callback, Request } from '@/composables/sync-data-options/model.ts';

export async function fetchDictionaryOptions<T>(
  request: Request<T>,
  cb: Callback<T>,
  resultVariable: Ref<Array<FormSelectOption>>,
  loaderVariable?: Ref<boolean>,
) {
  try {
    if (resultVariable.value.length) {
      return;
    }

    if (loaderVariable) {
      loaderVariable.value = true;
    }

    const { data } = await request;

    const response = Array.isArray(data) ? data : data.items;

    resultVariable.value = (response || []).reduce((acc, item) => {
      const optionItem = cb(item);

      acc.push(optionItem);

      return acc;
    }, [] as Array<FormSelectOption>);
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);
  } finally {
    if (loaderVariable) {
      loaderVariable.value = false;
    }
  }
}
