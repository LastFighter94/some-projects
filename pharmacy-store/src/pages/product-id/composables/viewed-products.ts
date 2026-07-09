import { reactive } from 'vue';
import { useAsyncData } from 'nuxt/app';
import { useLocalStorage } from '@/shared/lib/browser';
import {
  KEY_OF_SAVED_VIEWED_PRODUCTS,
  MAX_VIEWED_PRODUCTS_LENGTH,
} from '@/shared/config';
import { productApi } from '@/entities/product';
import { THEME } from '@/shared/lib/theme';
import { ProductIdPageBlock } from '../model';
import { ProductCardData } from '@/features/product/card';
import { GtmTypesSectionNames } from '@/features/analytics/gtm';

type RecentlyViewedProducts = ProductIdPageBlock<ProductCardData[]> & {
  isLoading: boolean;
};
interface RequiredParams {
  theme: THEME;
  recentlyViewedProducts: RecentlyViewedProducts;
  pageId: string;
}
interface UseViewedProducts {
  theme: THEME;
  pageId: string;
  isDefaultTheme: boolean;
}

export default function useViewedProducts({
  isDefaultTheme,
  theme,
  pageId,
}: UseViewedProducts) {
  const recentlyViewedProducts = reactive<RecentlyViewedProducts>({
    position: isDefaultTheme ? 2 : 1,
    isLoading: true,
    data: [],
  });
  const requiredParams: RequiredParams = {
    recentlyViewedProducts,
    pageId,
    theme,
  };

  return {
    recentlyViewedProducts,
    getRecentlyViewedProducts: () => get(requiredParams),
    addViewedProducts: () => addViewedProducts(pageId),
  };
}

async function get({ pageId, recentlyViewedProducts, theme }: RequiredParams) {
  try {
    const viewedProducts = useLocalStorage<string[]>(
      KEY_OF_SAVED_VIEWED_PRODUCTS,
      [],
    );

    const filtredProducts = viewedProducts.value.filter(
      (item) => item !== pageId,
    );

    if (!filtredProducts.length) {
      return;
    }

    const { data } = await useAsyncData('getRecentlyViewedProducts', () =>
      productApi.getProductByUrls(
        filtredProducts,
        theme,
        GtmTypesSectionNames.VIEWED_PRODUCTS,
      ),
    );

    if (data.value?.length) {
      recentlyViewedProducts.data = data.value;
    }
  } catch (error) {
    console.log(error);
  } finally {
    recentlyViewedProducts.isLoading = false;
  }
}

function addViewedProducts(pageId: string) {
  const viewedProducts = useLocalStorage<string[]>(
    KEY_OF_SAVED_VIEWED_PRODUCTS,
    [],
  );
  const isProductRegistered = viewedProducts.value.find((id) => id === pageId);

  if (!isProductRegistered) {
    if (viewedProducts.value.length >= MAX_VIEWED_PRODUCTS_LENGTH) {
      const items = [...viewedProducts.value];

      items
        .reverse()
        .splice(
          MAX_VIEWED_PRODUCTS_LENGTH - viewedProducts.value.length - 1,
          viewedProducts.value.length + 1 - MAX_VIEWED_PRODUCTS_LENGTH,
        );

      viewedProducts.value = [...items.reverse()];
    }

    viewedProducts.set([...viewedProducts.value, pageId]);
  }
}
