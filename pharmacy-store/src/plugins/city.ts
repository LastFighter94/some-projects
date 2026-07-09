import { defineNuxtPlugin, useCookie, useRoute } from 'nuxt/app';
import { Pinia } from 'pinia';
import { useCityStore, City, DEFAULT_REGION_ID, Region } from '@/entities/city';
import { DeliveryTypeEnum } from '@/features/header/region-get-method-modal/model.ts';

export default defineNuxtPlugin(async (nuxtApp) => {
  const route = useRoute();
  const cityStore = useCityStore(nuxtApp.$pinia as Pinia);

  // 0 - получим список регионов с бека
  const regionCities = await cityStore.getRegionCities();

  // 1 - из роута достаем текущий префикс города
  const cityUrlPrefix = route.params?.city || '';
  let activeRegionId: string | null = null;
  let activeCityId: string | null = null;
  let needSaveToCookie = false;
  let is404Page = false;

  // 2 - если его нет - тогда прочитаем из куки
  if (!cityUrlPrefix) {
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
      if (region.prefix === cityUrlPrefix) {
        activeRegionId = region.regionId;
      }

      const city = region.cities.find((ct) => ct.prefix === cityUrlPrefix);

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
    needSaveToCookie = true;
  }

  const storeIdCookie = useCookie('storeId');
  const shippingMethodCookie = useCookie('shippingMethod');

  // сохраним регион и город в стор
  await cityStore.setActiveRegionCity(
    activeRegion,
    activeCity,
    needSaveToCookie,
  );

  await cityStore.setStoreIdAndShippingMethod(
    storeIdCookie.value || '',
    shippingMethodCookie.value as DeliveryTypeEnum,
  );

  if (is404Page) {
    throw createError({ statusCode: 404, message: 'City not found' });
  }
});
