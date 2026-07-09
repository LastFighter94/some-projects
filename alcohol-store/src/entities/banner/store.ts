import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type { RouteLocationNormalizedLoaded } from 'vue-router';
import {
  type BannerFromServer,
  BannerSlotCode,
  type GetBannerListOptions,
} from '@/entities/banner/model';
import { getQueryValue, routerName } from '@/router';
import { bannerApi } from '@/entities/banner/index';
import { type ServerAbstractSearchAdvancedDto } from '@/app/api';
import { serverLog } from '@/shared/lib/server-log.ts';

export const useBannerStore = defineStore('banner', () => {
  const pagesAdvancedBanner = [routerName.CATALOG_BY_CATEGORY];
  const defaultQueryParams = {
    page: 1,
    size: 40,
  };
  const defaultBannerSlotCode = BannerSlotCode.END_TO_END;

  // routeName
  const localRouteName = ref<string | null>(null);

  // Состояния для хранения данных для запроса баннера
  const isBannerLoading = ref<boolean>(false);

  // Баннеры
  const defaultBannerList = ref<BannerFromServer[]>([]);
  const currentBannerList = ref<BannerFromServer[]>([]);

  // Актуальный баннер
  const bannerList = computed(() => {
    if (
      localRouteName.value &&
      pagesAdvancedBanner.includes(localRouteName.value as routerName)
    ) {
      return currentBannerList.value;
    }

    return defaultBannerList.value;
  });

  // Получаем список баннеров
  async function updateBannerList(
    route: RouteLocationNormalizedLoaded,
    options?: GetBannerListOptions | null,
  ) {
    const queryParams: ServerAbstractSearchAdvancedDto = {
      ...defaultQueryParams,
      q: defaultBannerSlotCode,
    };
    let res: BannerFromServer[] = [];

    isBannerLoading.value = true;

    localRouteName.value = typeof route.name === 'string' ? route.name : null;

    try {
      const isDefaultBannerSlot = queryParams.q === defaultBannerSlotCode;

      if (route.name === routerName.CATALOG_BY_CATEGORY) {
        const { categoryId } = options || {};

        queryParams.q = BannerSlotCode.BANNER_FOR_CATEGORY_PAGE;

        const generalBanners = await getAdvancedBanner(queryParams);
        const bannersForCategory = categoryId
          ? await getAdvancedBanner({ ...queryParams, categoryId })
          : [];

        res = [...generalBanners, ...bannersForCategory].sort(
          (a, b) => a.sortIndex - b.sortIndex,
        );
      } else {
        res = await getDefaultBanner();
        defaultBannerList.value = res;
      }

      if (
        !isDefaultBannerSlot &&
        !res.length &&
        !defaultBannerList.value.length
      ) {
        res = await getDefaultBanner();
        defaultBannerList.value = res;
      }
    } catch (e) {
      // eslint-disable-next-line
      serverLog(e, true);
      currentBannerList.value = defaultBannerList.value;
    } finally {
      currentBannerList.value = !res.length ? defaultBannerList.value : res;
      isBannerLoading.value = false;
    }
  }

  // async function initBanner() {
  //   isBannerLoading.value = false;
  //   try {
  //     defaultBannerList.value = await getDefaultBanner();
  //   } finally {
  //     isBannerLoading.value = false;
  //   }
  // }

  // Функция для получения дефолтного баннера
  async function getDefaultBanner() {
    const data = await bannerApi.getList({
      ...defaultQueryParams,
      q: defaultBannerSlotCode,
    });
    return data?.list || [];
  }

  // Функция для получения особого баннера
  async function getAdvancedBanner(
    queryParams: ServerAbstractSearchAdvancedDto,
  ) {
    const data = await bannerApi.getAdvancedList(queryParams);
    return data?.list || [];
  }

  return {
    bannerList,
    localRouteName,
    currentBannerList,
    defaultBannerList,
    updateBannerList,
  };
});
