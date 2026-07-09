import { reactive } from 'vue';
import { createError, useAsyncData } from 'nuxt/app';
import {
  defaultProductPage,
  productApi,
  ProductIdPageData,
  ProductPriceDto,
} from '@/entities/product';
import { ShortProductCard } from '@/pages/product-id/model';
import { OrderItemType } from '@/entities/checkout';
import { THEME } from '@/shared/lib/theme';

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
    getPage: (pageId: string, theme: THEME) =>
      getPage(pageId, { page, shortProductCard }, theme),
    handleChangePrice: (newSelectedPrice: ProductPriceDto) => {
      page.selectedPrice = newSelectedPrice;
      shortProductCard.price = newSelectedPrice;
    },
  };
}

async function getPage(pageId: string, pageData: PageData, theme: THEME) {
  const { data } = await useAsyncData('getBundleIdPage', () =>
    productApi.getBundleById(pageId, theme),
  );

  if (!data.value) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Page Not Found',
      fatal: true,
    });
  }

  setPage(
    {
      ...data.value,
      type: OrderItemType.BUNDLE,
    },
    pageData,
  );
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
