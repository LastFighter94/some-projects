import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import {
  type City,
  type CityRegion,
  DEFAULT_REGION_ID,
  type Region,
} from './model';
import { cityApi } from '~/entities/city';

export const useCityStore = defineStore('city', () => {
  // выбранный город
  const activeCity = ref<City | null>(null);
  // выбранный регион
  const activeRegion = ref<Region | null>(null);
  // регионы с городами
  const regionCityList = ref<Array<Region>>([]);

  // пользователь не выбрал регион и город (он поумолчанию)
  const isDefaultRegion = computed(() => {
    return (
      activeRegion.value?.regionId === DEFAULT_REGION_ID && !activeCity.value
    );
  });

  const activeCityName = computed(() => {
    const cityName = activeCity.value ? activeCity.value.name : '';
    const regionName = activeRegion.value ? activeRegion.value.name : '';
    return cityName || regionName;
  });

  const dadataRegions = computed(() => {
    const name = String(activeCityName.value).toLowerCase();
    const key = activeCity.value ? 'city' : 'region';

    if (!name) {
      return [];
    }

    if (name.includes('москва и мо')) {
      return [{ region: 'Москва' }, { region: 'Московская' }];
    }

    if (name.includes('москва')) {
      return [{ region: 'Москва' }];
    }

    if (name.includes('санкт-петербург и ло')) {
      return [{ region: 'Санкт-Петербург' }, { region: 'Ленинградская' }];
    }

    if (name.includes('санкт-петербург')) {
      return [{ region: 'Санкт-Петербург' }];
    }

    // убираем лишнее для дадаты
    if (name.includes('область')) {
      return [{ region: name.replace('область', '').trim() }];
    }

    // убираем лишнее для дадаты
    if (name.includes('республика')) {
      return [{ region: name.replace('республика', '').trim() }];
    }

    // убираем лишнее для дадаты
    if (name.includes(' край')) {
      return [{ region: name.replace('край', '').trim() }];
    }

    return [{ [key]: String(activeCityName.value).trim() }];
  });

  const activeCityOrRegionDecName = computed(() => {
    const cityName = activeCity.value ? activeCity.value.decName : '';
    const regionName = activeRegion.value ? activeRegion.value.decName : '';
    return cityName || regionName;
  });

  const activeStoreCount = computed(() => {
    const cityStoreCount = activeCity.value ? activeCity.value.storeCount : '';
    const regionStoreCount = activeRegion.value
      ? activeRegion.value.storeCount
      : '';
    return cityStoreCount || regionStoreCount;
  });

  const cityPrefix = computed(() => {
    const cityStorePrefix = activeCity.value ? activeCity.value.prefix : '';
    const regionStorePrefix = activeRegion.value
      ? activeRegion.value.prefix
      : '';
    return cityStorePrefix || regionStorePrefix || '';
  });

  const mainPageName = computed(() => {
    if (activeCity.value && activeCity.value.prefix) {
      return activeCity.value.name;
    }

    return 'Главная';
  });

  function formTitleWithCity(title: string, isSeo = false, prefix = 'в') {
    let decName = activeCityOrRegionDecName.value;

    if (!decName && isSeo) {
      decName = `Москве`;
    }

    if (title) {
      return `${title}${decName ? ` ${prefix} ${decName}` : ''}`;
    }

    return decName;
  }

  function getRegionById(regionId: string) {
    return (
      regionCityList.value.find((reg) => reg.regionId === regionId) || null
    );
  }

  // установить текущий регион и город
  function setActiveRegionCity(
    region: Region | null,
    city: City | null,
    saveToCookie = false,
  ) {
    const oldCityPrefix = activeCity.value?.prefix?.toLowerCase();

    activeRegion.value = region;
    activeCity.value = city;

    if (saveToCookie) {
      const hostname = import.meta.server
        ? useRequestURL().hostname
        : window.location.hostname;
      const parts = hostname.split('.');

      if (
        parts[0] === oldCityPrefix ||
        parts[0] === city?.prefix?.toLowerCase()
      ) {
        parts.shift();
      }

      const savedData = JSON.stringify({
        regionId: activeRegion.value?.regionId,
        cityId: activeCity.value?.cityId,
      } as CityRegion);

      const cityCookie = useCookie('city', {
        domain: `.${parts.join('.')}`,
        maxAge: 60 * 60 * 24 * 91, // 91 days
      });

      cityCookie.value = savedData;
    }
  }

  async function getRegionCities(): Promise<Array<Region>> {
    if (regionCityList.value.length) {
      return regionCityList.value;
    }

    // получим данные с сервера и положим в стор
    regionCityList.value = await cityApi.getRegionCities();

    return regionCityList.value;
  }

  return {
    activeCity,
    activeRegion,
    activeCityOrRegionDecName,
    regionCityList,
    activeCityName,
    dadataRegions,
    activeStoreCount,
    cityPrefix,
    mainPageName,
    isDefaultRegion,

    setActiveRegionCity,
    getRegionCities,
    formTitleWithCity,
    getRegionById,
  };
});
