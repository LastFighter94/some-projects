import { reactive } from 'vue';
import { createError, navigateTo, useAsyncData, type NuxtApp } from 'nuxt/app';
import {
  defaultProductPage,
  productApi,
  ProductIdPageData,
  ProductPriceDto,
} from '@/entities/product';
import { ShortProductCard } from '../model';
import { useBannerStore } from '@/entities/banner/store';
import { routerName, routerPath } from '@/router';
import { userApi } from '@/entities/user';
import { IImportantProduct } from '@/entities/user/model';
import { THEME } from '@/shared/lib/theme';
// import { openSearchServerLog } from '@/shared/lib/opensearch-logging.ts';
// import { OPENSEARCH_PRODUCTS_404_INDEX } from '@/shared/config/opensearch-indexes.ts';

interface PageData {
  page: ProductIdPageData;
  shortProductCard: ShortProductCard;
}

export default function usePage() {
  const page = reactive<ProductIdPageData>({ ...defaultProductPage });
  const shortProductCard = reactive<ShortProductCard>({
    id: '',
    title: '',
    poster: null,
    attributes: {},
    price: null,
    minPrice: '',
  });

  return {
    page,
    shortProductCard,
    getPage: (nuxtApp: NuxtApp, pageId: string, theme: THEME) =>
      getPage(nuxtApp, pageId, { page, shortProductCard }, theme),
    handleChangePrice: (newSelectedPrice: ProductPriceDto) => {
      page.selectedPrice = newSelectedPrice;
      shortProductCard.price = newSelectedPrice;
    },
  };
}

async function getPage(
  nuxtApp: NuxtApp,
  pageId: string,
  pageData: PageData,
  theme: THEME,
) {
  const { data } = await useAsyncData('getProductIdPage', () =>
    productApi.getByIdFullData(pageId, theme, nuxtApp),
  );

  const productData = data.value?.data || null;

  if (!productData) {
    // пока нет смысла в этом логе - собираем общие ошибки и смотрим
    // openSearchServerLog({
    //   message: 'product-page-not-found-1',
    //   index: OPENSEARCH_PRODUCTS_404_INDEX,
    //   pageId,
    // });

    throw createError({
      statusCode: 404,
      statusMessage: 'Product Page Not Found',
      fatal: true,
      data: {
        sourceData: data.value?.sourceData,
        errorMessage: data.value?.errorMessage,
      },
    });
  }

  // тут передан не тот pageId(от другой локали - поэтому нужен редирект)
  if (pageId && productData.url && pageId !== productData.url) {
    nuxtApp.runWithContext(() =>
      navigateTo(routerPath.productId(productData.url as string), {
        redirectCode: 301,
      }),
    );
    return;
  }

  setPage(productData, pageData);
  await setBanner(productData.id);
}

export async function getImportantProduct(): Promise<IImportantProduct | null> {
  const loyaltyCardData = await userApi.getUserLoyaltyCard();

  return loyaltyCardData?.cardInfo?.importantProduct || null;
}

async function setBanner(productId: string) {
  const bannerStore = useBannerStore();

  if (bannerStore && typeof bannerStore.setBannerProductId === 'function') {
    bannerStore.setRouteName(routerName.PRODUCT_ID);
    bannerStore.setBannerProductId(productId);
    await bannerStore.getBannerList(routerName.PRODUCT_ID);
  }
}

function setPage(
  serverData: ProductIdPageData,
  { page, shortProductCard }: PageData,
) {
  Object.keys(serverData).forEach((name) => {
    const key = name as keyof ProductIdPageData;
    const item = serverData[key];

    if (item && key in page) {
      // @ts-ignore
      page[key] = item;
    }
  });

  shortProductCard.id = serverData.id;
  shortProductCard.title = serverData.title;
  shortProductCard.attributes = serverData.attributes.all;
  shortProductCard.price = serverData.selectedPrice;
  shortProductCard.minPrice = Math.min(
    ...serverData.allowedPrices.map(
      (priceObj: ProductPriceDto) => priceObj.price,
    ),
  ).toString();

  if (serverData.gallery.length) {
    shortProductCard.poster = serverData.gallery[0];
  }
}
