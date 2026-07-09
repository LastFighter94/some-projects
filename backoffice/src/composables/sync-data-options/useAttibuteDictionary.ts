import { ref } from 'vue';
import { fetchDictionaryOptions } from '@/composables/sync-data-options/base.ts';
import api from '@/api';
import type { FormSelectOption } from '@/components/form/select/model.ts';
import { AnyObject, Request } from '@/composables/sync-data-options/model.ts';

function findIn(object: Record<string, any>, keys: string[]): string {
  let value = '';

  // eslint-disable-next-line no-plusplus
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];

    // eslint-disable-next-line no-prototype-builtins
    if (object.hasOwnProperty(key)) {
      value = String(object[key]);

      return value;
    }
  }

  return value;
}

export function useAttributeDictionaryOptions({ labelKeys, valueKeys }: { labelKeys?: string[], valueKeys?: string[] } = {}) {
  const isLoadingAttributeDictionary = ref(false);
  const attributeDictionaryOptions = ref<Array<FormSelectOption>>([]);

  function fetchAttributeDictionaryOptions(name: string) {
    return fetchDictionaryOptions(
      // @ts-ignore
      getAttibuteDictionaries(name),
      (item) => {
        const label = labelKeys ? findIn(item, labelKeys) : (item.name || item.value) as string;
        const value = valueKeys ? findIn(item, valueKeys) : (item.name || item.value) as string;

        return {
          label,
          value,
        };
      },
      attributeDictionaryOptions,
      isLoadingAttributeDictionary,
    );
  }

  return {
    isLoadingAttributeDictionary,
    attributeDictionaryOptions,
    fetchAttributeDictionaryOptions,
  };
}

// @ts-ignore
// eslint-disable-next-line consistent-return
export async function getAttibuteDictionaries(dictionaryName: string): Request<AnyObject> {
  const size = 5000;

  try {
    if (dictionaryName === 'NSI_CITY') {
      return await api.locale.city.getCities(1, size);
    }

    if (dictionaryName === 'NSI_COUNTRY') {
      return await api.locale.countries.getCountries(1, size);
    }

    if (dictionaryName === 'NSI_BASE_STORE') {
      return await api.locale.baseStore.getBaseStores(1, size);
    }

    if (dictionaryName === 'NSI_LANGUAGE') {
      return await api.locale.language.getLanguages(1, size);
    }

    if (dictionaryName === 'NSI_METRO') {
      return await api.locale.metro.getMetros(1, size);
    }

    if (dictionaryName === 'NSI_REGION') {
      return await api.locale.region.getRegions(1, size);
    }

    if (dictionaryName === 'NSI_STOREHOUSE') {
      return await api.locale.store.getStorehouses(1, size);
    }

    if (dictionaryName === 'NSI_MANUFACTURER') {
      return await api.locale.manufacturer.findAll2({
        page: 1,
        size,
      });
    }

    if (dictionaryName === 'NSI_ACTIVE_INGREDIENT') {
      return await api.locale.activeIngredient.findAll8({
        page: 1,
        size,
      });
    }

    if (dictionaryName === 'NSI_BRAND') {
      return await api.locale.brands.findAll7({
        page: 1,
        size,
      });
    }

    if (dictionaryName === 'NSI_UNIT_MEASURE') {
      return await api.locale.unitMeasure.findAll({
        page: 1,
        size,
      });
    }

    if (dictionaryName === 'NSI_RELEASE_FORM') {
      return await api.locale.releaseForm.findAll1({
        page: 1,
        size,
      });
    }
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  }
}
