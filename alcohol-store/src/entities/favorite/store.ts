import { defineStore } from 'pinia';
import { ref, computed, onMounted } from 'vue';
import {
  useLocalStorage,
  type UseLocalStorageResponse,
  useSessionStorage,
} from '@/shared/lib/browser';
import { favoriteApi } from '@/entities/favorite/api';
import {
  KEY_OF_SAVED_FAVORITE_PRODUCTS,
  KEY_OF_SAVED_FAVORITE_STORE,
  KEY_OF_SAVED_FAVORITE_STORES,
  KEY_OF_SAVED_ADDRESSES,
  // KEY_OF_SAVED_GET_METHOD,
  // KEY_OF_NEED_FOR_HINT,
} from '@/shared/config';
import type { ILocalStore } from '~/entities/stores/model/our-model';
import type { StoresInfoItem } from '~/entities/product/model';
import type {
  FavoriteStore,
  IDeliveryPoint,
  IFavoriteItems,
} from '@/entities/favorite/model';
import { useUserStore } from '~/entities/user/store';
import { DEFAULT_REGION_ID } from '~/entities/city/model';
import { DeliveryTypeEnum } from '~/features/header/region-get-method-modal/model';
// import { type DeliveryType } from '~/entities/cart/model/our-model';
import { productApi } from '~/entities/product/model';
import { type ProductFromList } from '~/entities/product/model/server-model';

export const useFavoriteStore = defineStore('favorite', () => {
  const favoriteItems = ref<IFavoriteItems>({
    productIds: [],
    bundleIds: [],
  });
  const favoriteItemsData = ref<ProductFromList[]>([]);
  const getFavoriteItemsData = computed(() => favoriteItemsData.value);

  const isTogglingFavorite = ref(false);

  const userStore = useUserStore();

  const favoriteStore = ref<FavoriteStore | null>(null);
  const favoriteStores = ref<FavoriteStore[]>([]);
  const savedAddresses = ref<IDeliveryPoint[]>([]);

  async function getFavoriteItems() {
    try {
      const serverFavoriteItems = await favoriteApi.getFavoriteItems();

      const lsFavoriteProducts = useLocalStorage<IFavoriteItems>(
        KEY_OF_SAVED_FAVORITE_PRODUCTS,
        { productIds: [], bundleIds: [] },
      );

      favoriteItems.value =
        serverFavoriteItems &&
        (serverFavoriteItems.productIds.length ||
          serverFavoriteItems.bundleIds.length)
          ? serverFavoriteItems
          : lsFavoriteProducts.value;

      lsFavoriteProducts.set(favoriteItems.value);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.log(e);
    }
  }

  async function toggleFavorite(productUrl: string) {
    if (isTogglingFavorite.value) {
      return;
    }

    isTogglingFavorite.value = true;

    try {
      const productType = productUrl.includes('bundle')
        ? 'bundleIds'
        : 'productIds';

      const index = favoriteItems.value[productType].indexOf(productUrl);
      if (index !== -1) {
        favoriteItems.value[productType].splice(index, 1);
      } else {
        favoriteItems.value[productType].push(productUrl);
      }

      const lsFavoriteProducts = useLocalStorage<IFavoriteItems>(
        KEY_OF_SAVED_FAVORITE_PRODUCTS,
        { productIds: [], bundleIds: [] },
      );

      lsFavoriteProducts.set(favoriteItems.value);

      if (userStore.isAuthorized) {
        await favoriteApi.saveFavoriteItems(favoriteItems.value);
      }

      const urls = [...favoriteItems.value.productIds];
      await fetchFavoriteProductsData(urls);
    } finally {
      isTogglingFavorite.value = false;
    }
  }

  async function fetchFavoriteProductsData(urls: string[]) {
    try {
      favoriteItemsData.value =
        await productApi.getRecentlyProductsByUrls(urls);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
    }
  }

  async function clearAllFavorites() {
    const allProductIds = [...favoriteItems.value.productIds];
    const allBundleIds = [...favoriteItems.value.bundleIds];

    const removePromises = [
      ...allProductIds.map((productId) => toggleFavorite(productId)),
      ...allBundleIds.map((bundleId) => toggleFavorite(bundleId)),
    ];

    try {
      await Promise.all(removePromises);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.log(e);
    }
  }

  async function toggleFavoriteStore(
    store: ILocalStore | (any & { id: string }),
    withServerSave: boolean = true,
  ) {
    // const { id } = store;
    favoriteStore.value = store;

    const isStoreExists = favoriteStores.value.some(
      (item: any) => item.id === store.id,
    );

    if (isStoreExists) {
      favoriteStores.value = favoriteStores.value.filter(
        (item: any) => item.id !== store.id,
      );
    }
    favoriteStores.value.unshift(store);

    const lsFavoriteStore = getTemporaryStorage<
      ILocalStore | (any & { id: string }) | null
    >(KEY_OF_SAVED_FAVORITE_STORE, null);
    const lsFavoriteStores = getTemporaryStorage<
      (ILocalStore | (any & { id: string }))[] | []
    >(KEY_OF_SAVED_FAVORITE_STORES, []);

    lsFavoriteStore.set(favoriteStore.value);
    lsFavoriteStores.set(favoriteStores.value);

    if (withServerSave && userStore.isAuthorized) {
      await favoriteApi.saveFavoriteShippingGroup({
        regionId: DEFAULT_REGION_ID,
        storeId: favoriteStore.value?.storeId,
        shippingMethod:
          DeliveryTypeEnum.PICKUP.toUpperCase() as DeliveryTypeEnum,
      });
    }

    disableAllAddresses();
  }

  function removeFavoriteStore() {
    const isFavoriteStore = getTemporaryStorage<
      ILocalStore | (StoresInfoItem & { storeId: string }) | null
    >(KEY_OF_SAVED_FAVORITE_STORE, null);

    favoriteStore.value = null;
    isFavoriteStore.set(null);
  }

  async function saveAddress(
    address: IDeliveryPoint,
    withServerSave: boolean = true,
  ) {
    savedAddresses.value.forEach((addr: IDeliveryPoint) => {
      addr.active = false;
    });

    const lsSavedAddresses = getTemporaryStorage<IDeliveryPoint[]>(
      KEY_OF_SAVED_ADDRESSES,
      [],
    );

    const newAddress = { ...address, active: true };
    savedAddresses.value.push(newAddress);

    lsSavedAddresses.set(savedAddresses.value);
    if (withServerSave) {
      // Временно убрали проверку авторизации для тестирования
      await favoriteApi.saveFavoriteShippingGroup({
        regionId: DEFAULT_REGION_ID,
        deliveryPoints: savedAddresses.value,
        shippingMethod:
          DeliveryTypeEnum.DELIVERY.toUpperCase() as DeliveryTypeEnum,
      });
    }
    removeFavoriteStore();
  }

  async function deleteAddress(index: number) {
    const lsSavedAddresses = getTemporaryStorage<IDeliveryPoint[]>(
      KEY_OF_SAVED_ADDRESSES,
      [],
    );

    savedAddresses.value.splice(index, 1);
    lsSavedAddresses.set(savedAddresses.value);

    if (userStore.isAuthorized) {
      await favoriteApi.saveFavoriteShippingGroup({
        regionId: DEFAULT_REGION_ID,
        deliveryPoints: savedAddresses.value,
        shippingMethod:
          DeliveryTypeEnum.DELIVERY.toUpperCase() as DeliveryTypeEnum,
      });
    }
  }

  function getTemporaryStorage<T>(
    key: string,
    initialValue: T,
  ): UseLocalStorageResponse<T> {
    return userStore.isAsmRole
      ? useSessionStorage(key, initialValue)
      : useLocalStorage(key, initialValue);
  }

  function disableAllAddresses() {
    savedAddresses.value.forEach((addr: any) => {
      addr.active = false;
    });

    const lsSavedAddresses = getTemporaryStorage<any[]>(
      KEY_OF_SAVED_ADDRESSES,
      [],
    );
    lsSavedAddresses.set(savedAddresses.value);
  }

  onMounted(async () => {
    const lsFavoriteStore = useLocalStorage<
      ILocalStore | (StoresInfoItem & { storeId: string }) | null
    >(KEY_OF_SAVED_FAVORITE_STORE, null);

    favoriteStore.value = lsFavoriteStore.value;

    const lsSavedAddresses = getTemporaryStorage<IDeliveryPoint[]>(
      KEY_OF_SAVED_ADDRESSES,
      [],
    );
    savedAddresses.value = lsSavedAddresses.value;
  });

  // function initLocalStorages() {
  //   const lsFavoriteProducts = getTemporaryStorage<IFavoriteItems>(
  //     KEY_OF_SAVED_FAVORITE_PRODUCTS,
  //     {
  //       productIds: [],
  //       bundleIds: [],
  //     },
  //   );
  //   const lsFavoriteStore = getTemporaryStorage<
  //     ILocalStore | (StoresInfoItem & { storeId: string }) | null
  //   >(KEY_OF_SAVED_FAVORITE_STORE, null);
  //   const lsFavoriteStores = getTemporaryStorage<
  //     (ILocalStore | (StoresInfoItem & { storeId: string }))[] | []
  //   >(KEY_OF_SAVED_FAVORITE_STORE, []);
  //   const lsSavedAddresses = getTemporaryStorage<IDeliveryPoint[]>(
  //     KEY_OF_SAVED_ADDRESSES,
  //     [],
  //   );
  //   const lsSelectedGetMethod = getTemporaryStorage<DeliveryType>(
  //     KEY_OF_SAVED_GET_METHOD,
  //     DeliveryTypeEnum.PICKUP,
  //   );
  //   const lsNeedForHint = getTemporaryStorage<boolean>(
  //     KEY_OF_NEED_FOR_HINT,
  //     false,
  //   );
  //
  //   return {
  //     lsFavoriteProducts,
  //     lsFavoriteStore,
  //     lsFavoriteStores,
  //     lsSavedAddresses,
  //     lsSelectedGetMethod,
  //     lsNeedForHint,
  //   };
  // }

  const favoriteCount = computed(() => {
    return (
      favoriteItems.value.productIds.length +
      favoriteItems.value.bundleIds.length
    );
  });

  return {
    favoriteItems,
    favoriteStore,
    favoriteCount,
    savedAddresses,
    getFavoriteItems,
    toggleFavorite,
    clearAllFavorites,
    toggleFavoriteStore,
    removeFavoriteStore,
    saveAddress,
    deleteAddress,
    getFavoriteItemsData,
    fetchFavoriteProductsData,
  };
});
