import { computed, reactive } from 'vue';
import { createError, useAsyncData } from 'nuxt/app';
import { THEME } from '@/shared/lib/theme';
import { AnaloguesPageData, productApi } from '@/entities/product';
import { useBannerStore } from '@/entities/banner/store.ts';
import { routerName } from '@/router';
import { useCityStore } from '@/entities/city';

const page: AnaloguesPageData = reactive({
  title: '',
  breadcrumbs: [],
  analogues: [],
  certificates: [],
  minPrice: 0,
  links: [],
});

export default function usePage(isDefaultTheme: boolean) {
  const description = computed(() => {
    const cityStore = useCityStore();
    const city = cityStore.activeCityOrRegionDecName;

    return isDefaultTheme
      ? `Аналоги ${page.title} по цене от ${page.minPrice} руб. (при заказе с сайта). Купить дешёвые заменители ${page.title} в ${city}, доставка в аптеку рядом с домом.`
      : `Купить дешёвые аналоги ${page.title} в ${city}, действует доставка до ближайшей аптеки или на дом. <br/>
        Цена заменителей ${page.title} на сайте нашей интернет-аптеки начинается от ${page.minPrice} руб.`;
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
    getPage,
  };
}

async function getPage(pageUrl: string, theme: THEME) {
  const { data } = await useAsyncData('getProductAnalogues', () =>
    productApi.getAnalogues(pageUrl, theme, true),
  );
  const serverData = data.value?.formattedData;

  if (!serverData) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Analogs Page Not Found',
      data: {
        sourceData: data.value?.sourceData,
        errorMessage: data.value?.errorMessage,
      },
    });
  }

  Object.keys(serverData).forEach((name) => {
    const key = name as keyof AnaloguesPageData;
    const item = serverData[key];

    if (item && key in page) {
      // @ts-ignore
      page[key] = item;
    }
  });

  await setBanner();
}

async function setBanner() {
  const bannerStore = useBannerStore();

  if (bannerStore) {
    bannerStore.setRouteName(routerName.OSP_ANALOG);
    await bannerStore.getBannerList(routerName.OSP_ANALOG);
  }
}
