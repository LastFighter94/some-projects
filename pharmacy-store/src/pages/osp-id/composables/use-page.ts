import { computed, reactive } from 'vue';
import { createError, useAsyncData } from 'nuxt/app';
import { defaultOspPageData, ospApi, type OspPageData } from '@/entities/osp';
import { ProductCardData } from '@/features/product/card';
import { useCityStore } from '@/entities/city';
import { getCatalogPageType, routerName } from '@/router';
import { useBannerStore } from '@/entities/banner/store.ts';

export default function usePage() {
  const {
    public: { isDefaultTheme },
  } = useRuntimeConfig();

  const page = reactive<OspPageData>({ ...defaultOspPageData });
  const { activeCityOrRegionDecName } = useCityStore();

  const description = computed(() => {
    const instructionGz = [
      `Инструкция по применению для ${page.title}.`,
      `Цена на ${page.title} в аптеках в ${activeCityOrRegionDecName} от ${page.minPrice} руб.`,
      `Купить ${page.title} можно на сайте или в аптеке, имеется доставка на дом.`,
    ];

    const instruction366 = [
      `Купить ${page.title} можно в аптеках в ${activeCityOrRegionDecName} или на сайте.`,
      `Цена на ${page.title} в интернет-аптеке 366.ru начинается от ${page.minPrice} руб., имеется доставка на дом.`,
      `Инструкция по применению для ${page.title}.`,
    ];

    return isDefaultTheme ? instruction366 : instructionGz;
  });

  return {
    page,
    description,
    breakpoints: {
      '560': {
        slidesPerView: 3.5,
        spaceBetween: 40,
      },
      '768': {
        slidesPerView: 5.5,
        spaceBetween: 40,
      },
      '1024': {
        slidesPerView: 4,
        spaceBetween: 40,
      },
      '1280': {
        slidesPerView: 6,
        spaceBetween: 40,
      },
    },
    getPage: (pageId: string) => getPage(pageId, page),
  };
}

async function getPage(pageId: string, page: OspPageData) {
  const { data } = await useAsyncData('getOspPage', () => ospApi.get(pageId));
  const serverData = data.value?.formattedData;

  if (!serverData) {
    throw createError({
      statusCode: 404,
      statusMessage: 'OSP Page Not Found',
      data: {
        sourceData: data.value?.sourceData,
        errorMessage: data.value?.errorMessage,
      },
    });
  }

  Object.keys(serverData).forEach((name) => {
    const key = name as keyof OspPageData;
    const item = serverData[key];

    if (item && key in page) {
      // @ts-ignore
      page[key] = item;
    }
  });

  page.productsIds = page.products.map(
    (product: ProductCardData) => product.id,
  );

  await setBanner();
}

async function setBanner() {
  const bannerStore = useBannerStore();

  if (bannerStore) {
    bannerStore.setRouteName(routerName.OSP_ID);
    await bannerStore.getBannerList(routerName.OSP_ID);
  }
}
