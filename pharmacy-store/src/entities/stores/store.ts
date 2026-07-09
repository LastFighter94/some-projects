import { computed, ref, watch } from 'vue';
import { defineStore } from 'pinia';
import type { StoreQuantity } from './model';
import { storesApi } from './api.ts';
import { useFavoriteStore } from '@/entities/favorite/store.ts';
import { serverLog } from '@/shared/lib/server-log.ts';

export const useShopStore = defineStore('shop', () => {
  const favoriteStore = useFavoriteStore();

  const storesQuantity = ref<StoreQuantity[]>([]);
  const productsInFavoriteStore = ref<{ [productId: string]: number }>({});
  const isLoading = ref<boolean>(false);
  const currentProductIds = computed(() =>
    storesQuantity.value.map((item) => item.productCode),
  );
  const currentFavoriteProductIds = computed(() =>
    Object.keys(productsInFavoriteStore.value),
  );

  // поменялась любимая аптека - перезапросим данные по товарам
  watch(
    () => favoriteStore.favoritePharmacy,
    () => {
      if (!favoriteStore.isInitialized) {
        return;
      }

      const ids = currentFavoriteProductIds.value.splice(0, 100);
      clearProductsInFavoriteStore();
      fetchProductsInFavoriteStore(ids);
    },
  );

  async function getStoresQuantity(
    productIds: string[],
    isBundle: boolean = false,
  ) {
    const newProductIds = productIds.filter(
      (id) => !currentProductIds.value.includes(id),
    );
    const newFavoriteProductIds = productIds.filter(
      (id) => !currentFavoriteProductIds.value.includes(id),
    );

    if (!newProductIds.length && !newFavoriteProductIds.length) {
      return;
    }

    isLoading.value = true;

    try {
      if (newProductIds.length) {
        const data = await storesApi.getStoresQuantity(newProductIds, isBundle);

        const newProducts = data.filter(
          (item) => !currentProductIds.value.includes(item.productCode),
        );

        storesQuantity.value.push(...newProducts);
      }

      if (newFavoriteProductIds.length) {
        await fetchProductsInFavoriteStore(productIds);
      }

      isLoading.value = false;
    } catch (e) {
      // eslint-disable-next-line
      serverLog(e, true);
    }
  }

  function clearProductsInFavoriteStore() {
    productsInFavoriteStore.value = {};
  }

  async function fetchProductsInFavoriteStore(ids: string[]) {
    const storeId = favoriteStore.favoritePharmacy?.storeId || null;
    if (!storeId) {
      return null;
    }

    if (!ids.length) {
      return null;
    }

    const data = await storesApi.getFavoriteStoreDetail(storeId, ids);

    if (data && Object.keys(data).length) {
      productsInFavoriteStore.value = {
        ...productsInFavoriteStore.value,
        ...data,
      };
    }

    return storeId;
  }

  return {
    storesQuantity,
    productsInFavoriteStore,
    isLoading,

    getStoresQuantity,
  };
});
