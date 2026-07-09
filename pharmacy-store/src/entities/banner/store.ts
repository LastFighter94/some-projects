import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { BannerFromServer, BannerSlotCode } from '@/entities/banner/model';
import { routerName } from '@/router';
import { bannerApi } from '@/entities/banner/index';
import {
  ServerAbstractSearchAdvancedDto,
  ServerAbstractSearchDto,
} from '@/app/api';
import { serverLog } from '@/shared/lib/server-log.ts';

export const useBannerStore = defineStore('banner', () => {
  const pagesAdvancedBanner = [
    routerName.CATALOG_BY_CATEGORY,
    routerName.PRODUCT_ID,
    routerName.OSP_ID,
    routerName.OSP_ANALOG,
    routerName.SEARCH,
    routerName.CHECKOUT,
  ];

  const defaultQueryParams = {
    page: 1,
    size: 40,
  };

  // routeName
  const localRouteName = ref('');

  // Состояния для хранения данных для запроса баннера
  const bannerSearchQuery = ref<string | null>(null);
  const bannerCategoryId = ref<string | null>(null);
  const bannerProductId = ref<string | null>(null);
  const isBannerLoading = ref<boolean>(false);

  // Баннеры
  const defaultBannerList = ref<BannerFromServer[]>([]);
  const currentBannerList = ref<BannerFromServer[]>([]);

  // Актуальный баннер
  const bannerList = computed(() => {
    if (pagesAdvancedBanner.includes(localRouteName.value as routerName)) {
      return currentBannerList.value;
    }

    return defaultBannerList.value;
  });

  function setRouteName(routename: string) {
    localRouteName.value = routename;
  }

  // Получаем список баннеров
  async function getBannerList(routename?: string) {
    const queryParams: ServerAbstractSearchAdvancedDto = {
      ...defaultQueryParams,
      q: BannerSlotCode.END_TO_END,
    };
    let res;

    isBannerLoading.value = true;

    localRouteName.value = routename || localRouteName.value || '';

    try {
      switch (localRouteName.value) {
        case routerName.CATALOG_BY_CATEGORY:
          queryParams.q = BannerSlotCode.TOP_BANNER_FOR_CATEGORY_PAGE;
          queryParams.categoryId = bannerCategoryId.value || undefined;
          break;

        case routerName.PRODUCT_ID:
          queryParams.q = BannerSlotCode.TOP_BANNER_FOR_PRODUCT_PAGE;
          queryParams.productId = bannerProductId.value || undefined;
          break;

        case routerName.OSP_ID:
        case routerName.OSP_ANALOG:
          queryParams.q = BannerSlotCode.TOP_BANNER_FOR_OSP_PAGE;
          break;

        case routerName.CHECKOUT:
          queryParams.q = BannerSlotCode.TOP_BANNER_FOR_CART_PAGE;
          break;

        case routerName.SEARCH:
          queryParams.q = BannerSlotCode.TOP_BANNER_FOR_SEARCH_PAGE;
          queryParams.searchQuery = bannerSearchQuery.value || undefined;
          break;

        default:
          queryParams.q = BannerSlotCode.END_TO_END;
          break;
      }

      if (queryParams.q === BannerSlotCode.END_TO_END) {
        res = await getDefaultBannerEndToEnd(queryParams);
        defaultBannerList.value = res;
      } else {
        res = await getAdvancedBannerEndToEnd(queryParams);
      }

      if (
        (!res || res.length === 0) &&
        (!defaultBannerList.value || defaultBannerList.value.length === 0)
      ) {
        queryParams.q = BannerSlotCode.END_TO_END;
        res = await getDefaultBannerEndToEnd(queryParams);
        defaultBannerList.value = res;
      }
    } catch (e) {
      // eslint-disable-next-line
      serverLog(e, true);
      currentBannerList.value = defaultBannerList.value;
    } finally {
      // @ts-ignore
      currentBannerList.value =
        // @ts-ignore
        res?.length === 0 ? defaultBannerList.value : res;
      resetBannerState();
      isBannerLoading.value = false;
    }
  }

  async function getBannerListBySlotCode(
    routename: string,
    slotCode: BannerSlotCode,
  ) {
    const queryParams: ServerAbstractSearchAdvancedDto = {
      ...defaultQueryParams,
      q: slotCode,
    };
    let res;

    isBannerLoading.value = true;

    localRouteName.value = routename || localRouteName.value || '';

    try {
      switch (localRouteName.value) {
        case routerName.CATALOG_BY_CATEGORY:
          queryParams.q = BannerSlotCode.TOP_BANNER_FOR_CATEGORY_PAGE;
          queryParams.categoryId = bannerCategoryId.value || undefined;
          break;

        case routerName.PRODUCT_ID:
          queryParams.q = BannerSlotCode.TOP_BANNER_FOR_PRODUCT_PAGE;
          queryParams.productId = bannerProductId.value || undefined;
          break;

        case routerName.OSP_ID:
        case routerName.OSP_ANALOG:
          queryParams.q = BannerSlotCode.TOP_BANNER_FOR_OSP_PAGE;
          break;

        case routerName.CHECKOUT:
          queryParams.q = BannerSlotCode.TOP_BANNER_FOR_CART_PAGE;
          break;

        case routerName.SEARCH:
          queryParams.q = BannerSlotCode.TOP_BANNER_FOR_SEARCH_PAGE;
          queryParams.searchQuery = bannerSearchQuery.value || undefined;
          break;

        default:
          queryParams.q = BannerSlotCode.END_TO_END;
          break;
      }

      if (queryParams.q === BannerSlotCode.END_TO_END) {
        res = await getDefaultBannerEndToEnd(queryParams);
        defaultBannerList.value = res;
      } else {
        res = await getAdvancedBannerEndToEnd(queryParams);
      }

      if (
        (!res || res.length === 0) &&
        (!defaultBannerList.value || defaultBannerList.value.length === 0)
      ) {
        queryParams.q = BannerSlotCode.END_TO_END;
        res = await getDefaultBannerEndToEnd(queryParams);
        defaultBannerList.value = res;
      }
    } catch (e) {
      // eslint-disable-next-line
      serverLog(e, true);
      currentBannerList.value = defaultBannerList.value;
    } finally {
      // @ts-ignore
      currentBannerList.value =
        // @ts-ignore
        res?.length === 0 ? defaultBannerList.value : res;
      resetBannerState();
      isBannerLoading.value = false;
    }
  }

  async function initBanner() {
    isBannerLoading.value = true;
    try {
      defaultBannerList.value = await getDefaultBannerEndToEnd({
        ...defaultQueryParams,
        q: BannerSlotCode.END_TO_END,
      });
    } finally {
      isBannerLoading.value = false;
    }
  }

  // Функция для получения дефолтного end_to_end баннера
  async function getDefaultBannerEndToEnd(
    queryParams?: ServerAbstractSearchDto,
  ) {
    const newParams: ServerAbstractSearchDto = {
      ...(queryParams || {}),
    } as ServerAbstractSearchDto;

    // @ts-ignore
    delete newParams.categoryId;
    // @ts-ignore
    delete newParams.productId;
    // @ts-ignore
    delete newParams.searchQuery;

    if (!queryParams) {
      return [];
    }

    const data = newParams
      ? await bannerApi.getList(newParams)
      : await bannerApi.getList({
          ...defaultQueryParams,
          q: BannerSlotCode.END_TO_END,
        });

    return data?.list || [];
  }

  // Функция для получения особого баннера
  async function getAdvancedBannerEndToEnd(
    queryParams: ServerAbstractSearchAdvancedDto,
  ) {
    const data = await bannerApi.getAdvancedList(queryParams);
    return data?.list || [];
  }

  // Функция для установки значения поискового запроса
  function setBannerSearchQuery(query: string) {
    bannerSearchQuery.value = query;
  }

  // Функция для установки значения категории баннера
  function setBannerCategoryId(categoryId: string) {
    bannerCategoryId.value = categoryId;
  }

  // Функция для установки значения продукта баннера
  function setBannerProductId(productId: string) {
    bannerProductId.value = productId;
  }

  // Функция для сброса всех значений
  function resetBannerState() {
    bannerSearchQuery.value = null;
    bannerCategoryId.value = null;
    bannerProductId.value = null;
  }

  return {
    bannerList,
    defaultBannerList,
    currentBannerList,
    isBannerLoading,
    bannerSearchQuery,
    bannerCategoryId,

    setBannerSearchQuery,
    setBannerCategoryId,
    setBannerProductId,
    getBannerList,
    setRouteName,
    initBanner,
  };
});
