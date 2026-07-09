import { defineStore } from 'pinia';
import { useCookie, useRequestEvent, useRuntimeConfig } from 'nuxt/app';
import { ref, computed } from 'vue';
import { Region, City, DEFAULT_REGION_ID, CityRegion } from './model';
import { cityApi } from '@/entities/city/index';
import { serverLog } from '@/shared/lib/server-log.ts';
import { DeliveryTypeEnum } from '@/features/header/region-get-method-modal/model.ts';
import { useUserStore } from '@/entities/user';
import { useSessionStorage } from '@/shared/lib/browser';

export const useCityStore = defineStore('city', () => {
  // выбранный город
  const activeCity = ref<City | null>(null);
  // выбранный регион
  const activeRegion = ref<Region | null>(null);
  // регионы с городами
  const regionCityList = ref<Array<Region>>([]);
  // сохраненный storeId в куках (заполняется когда мы меняем адрес любимый)
  const storeId = ref<string | null>(null);
  // сохраненный storeId в куках (заполняется когда мы меняем адрес любимый)
  const shippingMethod = ref<DeliveryTypeEnum | null>(null);

  const userStore = useUserStore();

  const {
    public: { theme, nuxtRelease },
  } = useRuntimeConfig();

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

  const activeCityDecName = computed(() => {
    return activeCity.value
      ? activeCity.value.decName || activeCity.value.name
      : '';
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
    activeRegion.value = region;
    activeCity.value = city;

    if (saveToCookie) {
      const savedData = JSON.stringify({
        regionId: activeRegion.value?.regionId,
        cityId: activeCity.value?.cityId,
      } as CityRegion);

      if (userStore.isAsmRole) {
        const cityStore = useSessionStorage('city', '');
        cityStore.set(savedData);
      } else {
        const cityCookie = useCookie('city', {
          maxAge: 60 * 60 * 24 * 91, // 91 days
        });

        cityCookie.value = savedData;
      }
    }
  }

  // сделано для ASM модуля - так как он должен работать с sessionStorage
  function restoreSessionStorageForASM() {
    const cityStore = useSessionStorage('city', '');

    let activeRegionId: string | null = null;
    let activeCityId: string | null = null;

    if (cityStore.value) {
      try {
        const data = JSON.parse(cityStore.value) as CityRegion;

        if (data?.regionId) {
          activeRegionId = data.regionId;
        }

        if (data?.cityId) {
          activeCityId = data.cityId;
        }
      } catch (e) {
        // eslint-disable-next-line
        console.error(e);
      }
    }

    if (!activeRegionId) {
      activeRegionId = DEFAULT_REGION_ID;
    }

    // найдем сам регион
    const activeRegion: Region | null =
      regionCityList.value.find((reg) => reg.regionId === activeRegionId) ||
      null;
    let activeCity: City | null = null;

    // найдем сам город
    if (activeRegion && activeCityId) {
      activeCity =
        activeRegion.cities.find((city) => city.cityId === activeCityId) ||
        null;
    }

    setActiveRegionCity(activeRegion, activeCity, true);
  }

  function setStoreIdAndShippingMethod(
    strId: string,
    method: DeliveryTypeEnum,
  ) {
    storeId.value = strId;
    shippingMethod.value = method;
  }

  async function getRegionCities(): Promise<Array<Region>> {
    if (regionCityList.value.length) {
      return regionCityList.value;
    }

    try {
      const cacheKey = `regionCityList-${theme}-${nuxtRelease}`;

      const { value, addToCache } = await useDataCache<Array<Region>>(
        cacheKey,
        useRequestEvent(),
      );

      // уже есть в кеше - сразу положим из кеша
      if (value) {
        regionCityList.value = value || [];
        return regionCityList.value;
      }

      // получим данные с сервера
      const regions = await cityApi.getRegionCities();

      // положим в стор
      regionCityList.value = regions;

      // положим в кеш
      if (regions.length) {
        await addToCache(regions, [cacheKey], 300); // 5 мин
      }
    } catch (e) {
      // eslint-disable-next-line
      serverLog(e, true);
    }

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
    storeId,
    shippingMethod,
    isDefaultRegion,

    setActiveRegionCity,
    setStoreIdAndShippingMethod,
    getRegionCities,
    formTitleWithCity,
    getRegionById,
    restoreSessionStorageForASM,
  };
});
