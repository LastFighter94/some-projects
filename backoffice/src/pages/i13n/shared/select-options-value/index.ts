import { ref, Ref } from 'vue';
import { AxiosResponse } from 'axios';
import api from '@/api';
import { CustomPageable } from '@/api/generated/locale';
import type { FormSelectOption } from '@/components/form/select/model.ts';

type PageDTO<T> = {items?: Array<T>, pageable?: CustomPageable}
type Request<T> = Promise<AxiosResponse<PageDTO<T>, any>>
type Callback<T> = (item: T) => FormSelectOption

async function fetchData<T>(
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

    resultVariable.value = (data.items || []).reduce((acc, item) => {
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

export const storeTypesOptions = ref<Array<FormSelectOption>>([]);
export const isLoadingStoreTypesOptions = ref(false);

export async function fetchStoreTypes() {
  return fetchData(
    api.locale.storeType.getStoreTypes(1, 1000),
    (item) => ({
      label: item.typeId,
      value: item.typeId,
    }),
    storeTypesOptions,
    isLoadingStoreTypesOptions,
  );
}

export const regionOptions = ref<Array<FormSelectOption>>([]);
export const isLoadingRegionOptions = ref(false);

export async function fetchRegions() {
  return fetchData(
    api.locale.region.getRegions(1, 1000),
    (item) => ({
      label: `${item.regionId} - ${item.name}`,
      value: item.regionId,
    }),
    regionOptions,
    isLoadingRegionOptions,
  );
}

export const cityOptions = ref<Array<FormSelectOption>>([]);
export const isLoadingCityOptions = ref(false);

export async function fetchCities() {
  return fetchData(
    api.locale.city.getCities(1, 1000),
    (item) => ({
      label: item.name,
      value: item.cityId,
    }),
    cityOptions,
    isLoadingCityOptions,
  );
}

export const metroOptions = ref<Array<FormSelectOption>>([]);
export const isLoadingMetroOptions = ref(false);

export async function fetchMetros() {
  return fetchData(
    api.locale.metro.getMetros(1, 1000),
    (item) => ({
      label: `${item.code} - ${item.name}`,
      value: item.code,
    }),
    metroOptions,
    isLoadingMetroOptions,
  );
}

export const countryOptions = ref<Array<FormSelectOption>>([]);
export const isLoadingCountryOptions = ref(false);

export async function fetchCountries() {
  return fetchData(
    api.locale.countries.getCountries(1, 1000),
    (item) => ({
      label: item.name,
      value: item.countryId,
    }),
    countryOptions,
    isLoadingCountryOptions,
  );
}

export const baseStoreOptions = ref<Array<FormSelectOption>>([]);
export const isLoadingBaseStoreOptions = ref(false);

export async function fetchBaseStories() {
  return fetchData(
    api.locale.baseStore.getBaseStores(1, 1000),
    (item) => ({
      label: item.name,
      value: item.baseStoreId,
    }),
    baseStoreOptions,
    isLoadingBaseStoreOptions,
  );
}

export const storeOptions = ref<Array<FormSelectOption>>([]);
export const isLoadingStoreOptions = ref(false);

export async function fetchStores() {
  return fetchData(
    api.locale.store.getStorehouses(1, 1000),
    (item) => ({
      label: item.name,
      value: item.storeId,
    }),
    storeOptions,
    isLoadingStoreOptions,
  );
}

export const localeOptions = ref<Array<FormSelectOption>>([]);
export const isLoadingLocaleOptions = ref(false);

export async function fetchLocales() {
  return fetchData(
    api.locale.locale.getLocales(1, 1000),
    (item) => ({
      label: `${item.locale} - ${item.countryId} - ${item.baseStoreId}`,
      value: item.locale as string,
    }),
    localeOptions,
    isLoadingLocaleOptions,
  );
}

export const languageOptions = ref<Array<FormSelectOption>>([]);
export const isLoadingLanguageOptions = ref(false);

export async function fetchLanguages() {
  return fetchData(
    api.locale.language.getLanguages(1, 1000),
    (item) => ({
      label: `${item.languageId} - ${item.name}`,
      value: item.languageId,
    }),
    languageOptions,
    isLoadingLanguageOptions,
  );
}

export const legalEntitiesOptions = ref<Array<FormSelectOption>>([]);
export const isLoadinglegalEntitiesOptions = ref(false);

export async function fetchLegalEntites() {
  return fetchData(
    api.locale.legalEntites.getLegalEntities(1, 1000),
    (item) => ({
      label: `${item.inn} - ${item.name}`,
      value: String(item.legalEntityId),
    }),
    legalEntitiesOptions,
    isLoadinglegalEntitiesOptions,
  );
}
