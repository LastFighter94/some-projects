import { ref } from 'vue';
import { defineStore } from 'pinia';
import { initVuelidate } from '@/utils/validations';
import { CategoryDto, ProductCreateRequest } from '@/api/generated/product';
import { formatDate } from '@/helpers/date.ts';
import { mapByKeys } from '@/helpers/object.ts';
import { id } from '@/helpers';

export interface Barcode {
  id: string
  name: string
}

export interface ExternalCode {
  id: string
  extId: string
  value: string
}

function initState(data: Partial<ProductCreateRequest> = {}) {
  const source = {
    name: '',
    pageInfo: '',
    status: 'NEW',
    abstractProductId: '',
    categories: [],
    id: '',
    url: '',
    rating: '',
    ratingSetManually: false,
    activeFrom: '',
    localeDependentProperties: [
      {
        baseStoreId: '',
        countryId: '',
        url: '',
      },
    ],
    activeTo: '',
    labels: [],
    barcodes: [] as Array<Barcode>,
    externalCodes: [] as Array<ExternalCode>,
  };

  let barcodes: Array<Barcode> = [];
  let externalCodes: Array<ExternalCode> = [];

  if (data.barcodes && data.barcodes.length) {
    barcodes = data.barcodes.map((name) => ({ id: id(), name }));
  } else {
    barcodes = [{ id: id(), name: '' }];
  }

  if (data.externalCodes && Object.keys(data.externalCodes).length) {
    externalCodes = Object.keys(data.externalCodes).reduce((acc, extId) => {
      acc.push({
        id: id(),
        extId,
        value: (data.externalCodes || {})[extId],
      });

      return acc;
    }, [] as Array<ExternalCode>);
  } else {
    externalCodes = [{ id: id(), extId: '', value: '' }];
  }

  return mapByKeys(source, {
    ...data,
    barcodes,
    externalCodes,
  });
}

export const useBasicDataStore = defineStore('basic-store', () => {
  const rules = ref({
    name: ['required'],
    localeDependentProperties: ['required', 'requiredArray'],
  });

  const form = ref(initState());

  const { isValidForm, errorMessages, validationTouch, touchForm, currentPercent, resetValidation } = initVuelidate(rules.value, form);

  function setData(data: Partial<ProductCreateRequest>) {
    form.value = initState(data);
  }

  function $reset() {
    form.value = initState();
    resetValidation();
  }

  // отдаем данные без обработки
  function sourceData() {
    return { ...form.value };
  }

  // формируем объект данных который отправим на сервер
  function serverData(): ProductCreateRequest {
    // @ts-ignore
    const data: ProductCreateRequest = {
      name: form.value.name,
      url: form.value.url,
      localeDependentProperties: form.value.localeDependentProperties,
      labels: form.value.labels || [],
      barcodes: [],
      externalCodes: {}, // form.value.externalCodes,
    };

    if (form.value.barcodes && form.value.barcodes.length) {
      data.barcodes = (form.value.barcodes || []).map((barcode: Barcode) => barcode.name).filter(Boolean);
    }

    if (form.value.externalCodes && form.value.externalCodes.length) {
      data.externalCodes = (form.value.externalCodes || []).reduce((acc: {[key: string]: string}, item: ExternalCode) => {
        if (item.extId && item.value) {
          acc[item.extId] = item.value;
        }

        return acc;
      }, {} as {[key: string]: string});
    }

    if (form.value.pageInfo) {
      data.pageInfo = form.value.pageInfo;
    }

    if (form.value.rating) {
      data.rating = Number(form.value.rating);
    }

    data.ratingSetManually = Boolean(form.value.ratingSetManually);

    if (form.value.activeFrom) {
      data.activeFrom = formatDate(form.value.activeFrom, 'YYYY-MM-DD');
    }

    if (form.value.activeTo) {
      data.activeTo = formatDate(form.value.activeTo, 'YYYY-MM-DD');
    }

    if (form.value.categories.length) {
      const formattedCategories: CategoryDto[] = form.value.categories.map((item: CategoryDto) => {
        return {
          id: item.id,
          name: item.name,
          url: item.url,
          locale: item.locale,
        };
      });

      if (formattedCategories.length) {
        data.categories = formattedCategories;
      }
    }

    return data;
  }

  return {
    form,
    rules,

    isValidForm,
    errorMessages,
    currentPercent,

    setData,
    serverData,
    sourceData,
    validationTouch,
    touchForm,
    $reset,
  };
});
