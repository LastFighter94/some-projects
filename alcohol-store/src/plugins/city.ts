import { defineNuxtPlugin, useCookie } from 'nuxt/app';
import { type Pinia } from 'pinia';
import {
  useCityStore,
  type City,
  DEFAULT_REGION_ID,
  type Region,
  MOW_CITY_ID,
} from '@/entities/city';

export default defineNuxtPlugin(async (nuxtApp) => {
  const { hostname } = useRequestURL();
  const cityStore = useCityStore(nuxtApp.$pinia as Pinia);

  // 0 - получим список регионов с бека
  const regionCities = await cityStore.getRegionCities();
  const allCityPrefixes = regionCities.flatMap((item) =>
    item.cities.map((city) => city.prefix?.toLowerCase()),
  );

  // 1 - из host достаем текущий префикс города
  const parts = hostname.split('.');
  const citySubdomainPrefix =
    parts.length > 2 && allCityPrefixes.includes(parts[0]) ? parts[0] : null;
  let activeRegionId: string | null = null;
  let activeCityId: string | null = null;
  let needSaveToCookie = false;
  let is404Page = false;

  // 2 - если его нет - тогда прочитаем из куки
  if (!citySubdomainPrefix) {
    const cityCookie = useCookie('city');

    if (cityCookie.value) {
      try {
        const { regionId, cityId } = cityCookie.value as unknown as Record<
          string,
          string
        >;

        if (regionId) {
          activeRegionId = regionId;
        }

        if (cityId) {
          activeCityId = cityId;
        }
      } catch (e) {
        // eslint-disable-next-line
        console.log(e);
      }
    }
    // 3 - если есть - найдем по префиксу
  } else {
    regionCities.forEach((region) => {
      if (region.prefix.toLowerCase() === citySubdomainPrefix) {
        activeRegionId = region.regionId;
      }

      const city = region.cities.find(
        (ct) => ct.prefix?.toLowerCase() === citySubdomainPrefix,
      );

      if (city) {
        needSaveToCookie = true;
        activeCityId = city.cityId;
        activeRegionId = region.regionId;
      }
    });

    if (!activeRegionId && !activeCityId) {
      is404Page = true;
    }
  }

  // 4 если не нашли по префиксу или не нашли по куке - используем дефолтный город
  if (!activeRegionId && !activeCityId) {
    needSaveToCookie = true;
    activeRegionId = DEFAULT_REGION_ID;
    activeCityId = String(MOW_CITY_ID);
  }

  // найдем сам регион
  let activeRegion: Region | null =
    regionCities.find((reg) => reg.regionId === activeRegionId) || null;
  let activeCity: City | null = null;

  // найдем сам город
  if (activeRegion && activeCityId) {
    activeCity =
      activeRegion.cities.find((city) => city.cityId === activeCityId) || null;
  }

  // если так и не нашли регион - тогда берем первый из списка
  if (!activeRegion && regionCities.length) {
    activeRegion = { ...regionCities[0] };
    activeCity = activeRegion.cities?.[0] || null;
    needSaveToCookie = true;
  }

  // сохраним регион и город в стор
  await cityStore.setActiveRegionCity(
    activeRegion,
    activeCity,
    needSaveToCookie,
  );

  if (is404Page) {
    throw createError({ statusCode: 404, message: 'City not found' });
  }
});
