import { defineStore } from 'pinia';
import { ref, onMounted } from 'vue';
import { useCookie, useRuntimeConfig } from 'nuxt/app';
import {
  useLocalStorage,
  UseLocalStorageResponse,
  useSessionStorage,
} from '@/shared/lib/browser';
import {
  ASM_SESSION_SYNC_TOKEN,
  KEY_OF_NEED_FOR_HINT,
  KEY_OF_SAVED_ADDRESSES,
  KEY_OF_SAVED_FAVORITE_PHARMACIES,
  KEY_OF_SAVED_FAVORITE_PHARMACY,
  KEY_OF_SAVED_FAVORITE_PRODUCTS,
  KEY_OF_SAVED_GET_METHOD,
} from '@/shared/config';
import { ILocalStore } from '@/entities/stores/model';
import { THEME } from '@/shared/lib/theme';
import { MindboxProductItem } from '@/shared/services/model';
import { useMindbox } from '@/shared/services/mindbox';
import { productApi, PharmacyInfoItem } from '@/entities/product';
import {
  GtmEventForCart,
  GtmTypesSectionNames,
  gtmEvent,
} from '@/features/analytics/gtm';
import {
  DeliveryFormAddress,
  DeliveryType,
  DeliveryTypeEnum,
} from '@/features/header/region-get-method-modal/model';
import { favoriteApi } from '@/entities/favorite/api';
import { storesApi } from '@/entities/stores';
import { serverLog } from '@/shared/lib/server-log';
import { useUserStore } from '@/entities/user';
import {
  FavoritePharmacy,
  FavoriteShippingGroup,
  IDeliveryPoint,
  IFavoriteItems,
} from '@/entities/favorite/model';
import { DEFAULT_REGION_ID, useCityStore } from '@/entities/city';
import { Resolve } from '@/entities/user/model';

export const useFavoriteStore = defineStore('favorite', () => {
  // в избранном товары
  const favoriteItems = ref<IFavoriteItems>({
    productIds: [],
    bundleIds: [],
  });
  const favoritePharmacy = ref<FavoritePharmacy | null>(null);
  const favoritePharmacies = ref<FavoritePharmacy[]>([]);
  const savedAddresses = ref<IDeliveryPoint[]>([]);
  const selectedGetMethod = ref<DeliveryType>(DeliveryTypeEnum.PICKUP);
  const needForHint = ref(false);
  const isInitialized = ref(false); // проинициализировали

  const userStore = useUserStore();
  const cityStore = useCityStore();

  const mindbox = useMindbox();
  const {
    public: { theme },
  } = useRuntimeConfig();

  const favoriteCount = computed(() => {
    return (
      favoriteItems.value.productIds.length +
      favoriteItems.value.bundleIds.length
    );
  });

  onMounted(async () => {
    await userStore.waitInitializeUserData();

    // если заходим под новым пользователем АСМ - тогда нужно почистить все LocalStorage - так как это новый пользователь
    if (userStore.isAsmRole) {
      clearASMLocalStorage();
      cityStore.restoreSessionStorageForASM();
    }

    const {
      lsFavoriteProducts,
      lsFavoritePharmacy,
      lsFavoritePharmacies,
      lsSavedAddresses,
      lsSelectedGetMethod,
      lsNeedForHint,
    } = initLocalStorages();

    favoriteItems.value = lsFavoriteProducts.value;
    favoritePharmacy.value = lsFavoritePharmacy.value;
    savedAddresses.value = lsSavedAddresses.value;
    selectedGetMethod.value = lsSelectedGetMethod.value;
    favoritePharmacies.value = lsFavoritePharmacies.value;
    needForHint.value = lsNeedForHint.value;

    if (
      (!favoritePharmacy.value &&
        !(savedAddresses.value && savedAddresses.value.length)) ||
      userStore.isAsmRole
    ) {
      await initFavoritePharmacy();
    } else {
      saveFavoritePharmacyOrAddressInCookie(true);
    }

    if (userStore.isAuthorized) {
      await getFavoriteItems();
      await getFavoriteStores();
    }

    isInitialized.value = true;
  });

  function initLocalStorages() {
    const lsFavoriteProducts = getTemporaryStorage<IFavoriteItems>(
      KEY_OF_SAVED_FAVORITE_PRODUCTS,
      {
        productIds: [],
        bundleIds: [],
      },
    );
    const lsFavoritePharmacy = getTemporaryStorage<
      ILocalStore | (PharmacyInfoItem & { storeId: string }) | null
    >(KEY_OF_SAVED_FAVORITE_PHARMACY, null);
    const lsFavoritePharmacies = getTemporaryStorage<
      (ILocalStore | (PharmacyInfoItem & { storeId: string }))[] | []
    >(KEY_OF_SAVED_FAVORITE_PHARMACIES, []);
    const lsSavedAddresses = getTemporaryStorage<IDeliveryPoint[]>(
      KEY_OF_SAVED_ADDRESSES,
      [],
    );
    const lsSelectedGetMethod = getTemporaryStorage<DeliveryType>(
      KEY_OF_SAVED_GET_METHOD,
      DeliveryTypeEnum.PICKUP,
    );
    const lsNeedForHint = getTemporaryStorage<boolean>(
      KEY_OF_NEED_FOR_HINT,
      false,
    );

    return {
      lsFavoriteProducts,
      lsFavoritePharmacy,
      lsFavoritePharmacies,
      lsSavedAddresses,
      lsSelectedGetMethod,
      lsNeedForHint,
    };
  }

  // если заходим под новым пользователем АСМ - тогда нужно почистить все LocalStorage - так как это новый пользователь
  function clearASMLocalStorage(): void {
    if (!userStore.isAsmRole) {
      return;
    }

    const token = userStore.getAsmToken;

    const lsASMSessionSyncToken = getTemporaryStorage<string>(
      ASM_SESSION_SYNC_TOKEN,
      '',
    );

    // надо подчистить все sessionStorage
    if (lsASMSessionSyncToken.value !== token) {
      const {
        lsFavoriteProducts,
        lsFavoritePharmacy,
        lsFavoritePharmacies,
        lsSavedAddresses,
        lsSelectedGetMethod,
        lsNeedForHint,
      } = initLocalStorages();

      lsFavoriteProducts.remove();
      lsFavoritePharmacy.remove();
      lsFavoritePharmacies.remove();
      lsSavedAddresses.remove();
      lsSelectedGetMethod.remove();
      lsNeedForHint.remove();
    }

    lsASMSessionSyncToken.set(token);
  }

  function getTemporaryStorage<T>(
    key: string,
    initialValue: T,
  ): UseLocalStorageResponse<T> {
    return userStore.isAsmRole
      ? useSessionStorage(key, initialValue)
      : useLocalStorage(key, initialValue);
  }

  async function initFavoritePharmacy() {
    await userStore.waitInitializeUserData();

    let favoriteShippingGroup: FavoriteShippingGroup | null = null;

    if (userStore.isAuthorized) {
      favoriteShippingGroup = await favoriteApi.getFavoriteShippingGroup();
    }

    if (favoriteShippingGroup) {
      if (favoriteShippingGroup?.regionId) {
        const region = cityStore.getRegionById(favoriteShippingGroup?.regionId);

        // установим регион по-умолчанию и город по возможности
        if (region) {
          const city = favoriteShippingGroup?.cityId
            ? region.cities.find(
                (city) => city.cityId === favoriteShippingGroup.cityId,
              ) || null
            : null;

          cityStore.setActiveRegionCity(region, city, true);
        }
      }

      if (favoriteShippingGroup.storeId) {
        try {
          const store = await storesApi.getStoreById(
            favoriteShippingGroup.storeId,
          );

          if (store) {
            await toggleFavoritePharmacy(store, false);
            changeSelectedGetMethod(DeliveryTypeEnum.PICKUP);
          }
        } catch (err) {
          // eslint-disable-next-line
          serverLog(err, true);
        }
      } else if (favoriteShippingGroup.deliveryPoints?.length) {
        savedAddresses.value = favoriteShippingGroup.deliveryPoints;
        const activeAddress = savedAddresses.value.find(
          (address) => address.active,
        );
        await saveAddress(activeAddress as IDeliveryPoint, false);
        changeSelectedGetMethod(DeliveryTypeEnum.DELIVERY);
      }
    }
  }

  async function getFavoriteItems() {
    const serverFavoriteItems = await favoriteApi.getFavoriteItems();

    const lsFavoriteProducts = useLocalStorage<IFavoriteItems>(
      KEY_OF_SAVED_FAVORITE_PRODUCTS,
      {
        productIds: [],
        bundleIds: [],
      },
    );

    favoriteItems.value =
      serverFavoriteItems &&
      (serverFavoriteItems.productIds.length ||
        serverFavoriteItems.bundleIds.length)
        ? serverFavoriteItems
        : lsFavoriteProducts.value;

    lsFavoriteProducts.set(favoriteItems.value);
  }

  async function toggleFavorite(
    productUrl: string,
    dataForAnalytics?: GtmEventForCart | null,
  ) {
    const productType = productUrl.includes('bundle')
      ? 'bundleIds'
      : 'productIds';

    const index = favoriteItems.value[productType].indexOf(productUrl);
    if (index !== -1) {
      favoriteItems.value[productType].splice(index, 1);
    } else {
      favoriteItems.value[productType].push(productUrl);
      if (dataForAnalytics) gtmEvent.addToWishlist(dataForAnalytics);
    }

    const lsFavoriteProducts = getTemporaryStorage<IFavoriteItems>(
      KEY_OF_SAVED_FAVORITE_PRODUCTS,
      {
        productIds: [],
        bundleIds: [],
      },
    );

    lsFavoriteProducts.set(favoriteItems.value);
    emitFavoriteList();

    if (userStore.isAuthorized) {
      await favoriteApi.saveFavoriteItems(favoriteItems.value);
    }
  }

  async function toggleFavoritePharmacy(
    pharmacy: ILocalStore | (PharmacyInfoItem & { storeId: string }),
    withServerSave: boolean = true,
  ) {
    const { storeId } = pharmacy;
    favoritePharmacy.value = pharmacy;

    const isPharmacyExists = favoritePharmacies.value.some(
      (item) => item.storeId === pharmacy.storeId,
    );

    if (isPharmacyExists) {
      favoritePharmacies.value = favoritePharmacies.value.filter(
        (item) => item.storeId !== pharmacy.storeId,
      );
    }
    favoritePharmacies.value.unshift(pharmacy);

    const lsFavoritePharmacy = getTemporaryStorage<
      ILocalStore | (PharmacyInfoItem & { storeId: string }) | null
    >(KEY_OF_SAVED_FAVORITE_PHARMACY, null);
    const lsFavoritePharmacies = getTemporaryStorage<
      (ILocalStore | (PharmacyInfoItem & { storeId: string }))[] | []
    >(KEY_OF_SAVED_FAVORITE_PHARMACIES, []);

    if (favoritePharmacy.value && storeId) {
      mindbox.addFavoritePharmacies(storeId);
    } else if (storeId) {
      mindbox.removeFavoritePharmacies(storeId);
    }

    lsFavoritePharmacy.set(favoritePharmacy.value);
    lsFavoritePharmacies.set(favoritePharmacies.value);

    if (withServerSave && userStore.isAuthorized) {
      await favoriteApi.saveFavoriteShippingGroup({
        regionId: cityStore.activeRegion?.regionId || DEFAULT_REGION_ID,
        storeId: favoritePharmacy.value?.storeId,
        shippingMethod:
          DeliveryTypeEnum.PICKUP.toUpperCase() as DeliveryTypeEnum,
      });
    }

    disableAllAddresses();
    await saveFavoritePharmacyOrAddressInCookie();
  }

  function isFavoritePharmacy(pharmacy: ILocalStore) {
    return String(pharmacy.storeId) === String(favoritePharmacy.value?.storeId);
  }

  function removeFavoritePharmacy() {
    const isFavoritePharmacy = getTemporaryStorage<
      ILocalStore | (PharmacyInfoItem & { storeId: string }) | null
    >(KEY_OF_SAVED_FAVORITE_PHARMACY, null);

    if (favoritePharmacy.value?.storeId) {
      mindbox.removeFavoritePharmacies(favoritePharmacy.value.storeId);
    }

    favoritePharmacy.value = null;
    isFavoritePharmacy.set(null);
  }

  async function emitFavoriteList() {
    const { productIds } = favoriteItems.value;
    const { bundleIds } = favoriteItems.value;

    if (productIds.length) {
      const favoriteProductItems = await productApi.getProductByUrls(
        productIds.concat(bundleIds),
        theme as THEME,
        GtmTypesSectionNames.FAVORITE,
      );

      if (favoriteProductItems.length) {
        const items: Array<MindboxProductItem> = favoriteProductItems.map(
          (item) => ({
            product1cCode: String(item.extId || item.id),
            count: 1,
            pricePerItem: item.price?.value ? String(item.price?.value) : '',
          }),
        );

        mindbox.setWishList(items);
      }
    }
  }

  async function saveFavoritePharmacyOrAddressInCookie(isInitialize = false) {
    const storeIdCookie = useCookie('storeId', {
      maxAge: 60 * 60 * 24 * 2, // 2 days
    });
    const shippingMethodCookie = useCookie('shippingMethod', {
      maxAge: 60 * 60 * 24 * 2, // 2 days
    });

    let storeId = '';
    let shippingMethod = DeliveryTypeEnum.DELIVERY.toUpperCase();

    if (favoritePharmacy.value) {
      storeId = String(favoritePharmacy.value.storeId);
      shippingMethod = DeliveryTypeEnum.PICKUP.toUpperCase();
    } else if (savedAddresses.value && savedAddresses.value.length) {
      const address = savedAddresses.value.find((item) => item.active);

      if (
        address &&
        address.latitude &&
        address.longitude &&
        (!isInitialize || !storeIdCookie.value)
      ) {
        shippingMethod = DeliveryTypeEnum.DELIVERY.toUpperCase();

        // запрос получить стор айди по координатам
        const bestStoreId = await favoriteApi.getStoreBest(
          address.latitude,
          address.longitude,
        );

        if (bestStoreId) {
          storeId = bestStoreId;
        }
      }
    }

    // сохраним в куки
    if (storeId && storeIdCookie.value !== storeId) {
      storeIdCookie.value = storeId;
      shippingMethodCookie.value = shippingMethod;
    }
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
    if (withServerSave && userStore.isAuthorized) {
      await favoriteApi.saveFavoriteShippingGroup({
        regionId: cityStore.activeRegion?.regionId || DEFAULT_REGION_ID,
        deliveryPoints: savedAddresses.value,
        shippingMethod:
          DeliveryTypeEnum.DELIVERY.toUpperCase() as DeliveryTypeEnum,
      });
    }
    removeFavoritePharmacy();
    await saveFavoritePharmacyOrAddressInCookie();
  }

  async function clearFavoriteShippingGroup() {
    if (userStore.isAuthorized) {
      await favoriteApi.deleteFavoriteShippingGroup();
    }

    const storeIdCookie = useCookie('storeId', {
      maxAge: 60 * 60 * 24 * 2, // 2 days
    });
    const shippingMethodCookie = useCookie('shippingMethod', {
      maxAge: 60 * 60 * 24 * 2, // 2 days
    });

    storeIdCookie.value = '';
    shippingMethodCookie.value = '';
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
        regionId: cityStore.activeRegion?.regionId || DEFAULT_REGION_ID,
        deliveryPoints: savedAddresses.value,
        shippingMethod:
          DeliveryTypeEnum.DELIVERY.toUpperCase() as DeliveryTypeEnum,
      });
    }
  }

  async function changeActiveAddress(index: number) {
    savedAddresses.value.forEach((address) => {
      address.active = false;
    });

    const lsSavedAddresses = getTemporaryStorage<IDeliveryPoint[]>(
      KEY_OF_SAVED_ADDRESSES,
      [],
    );

    let regionId = DEFAULT_REGION_ID;

    if (savedAddresses.value[index]) {
      savedAddresses.value[index].active = true;

      regionId =
        savedAddresses.value[index].regionId ||
        cityStore.activeRegion?.regionId ||
        DEFAULT_REGION_ID;
    }

    if (regionId) {
      const region = cityStore.getRegionById(regionId);

      if (region) {
        cityStore.setActiveRegionCity(region, null, true);
      }
    }

    lsSavedAddresses.set(savedAddresses.value);

    if (userStore.isAuthorized) {
      await favoriteApi.saveFavoriteShippingGroup({
        regionId,
        deliveryPoints: savedAddresses.value,
        shippingMethod:
          DeliveryTypeEnum.DELIVERY.toUpperCase() as DeliveryTypeEnum,
      });
    }

    removeFavoritePharmacy();
    await saveFavoritePharmacyOrAddressInCookie();
  }

  function disableAllAddresses() {
    savedAddresses.value.forEach((addr: IDeliveryPoint) => {
      addr.active = false;
    });

    const lsSavedAddresses = getTemporaryStorage<IDeliveryPoint[]>(
      KEY_OF_SAVED_ADDRESSES,
      [],
    );
    lsSavedAddresses.set(savedAddresses.value);
  }

  function changeSelectedGetMethod(delivery: DeliveryType) {
    const lsSelectedGetMethod = getTemporaryStorage<DeliveryType>(
      KEY_OF_SAVED_GET_METHOD,
      DeliveryTypeEnum.PICKUP,
    );

    selectedGetMethod.value = delivery;
    lsSelectedGetMethod.set(delivery);
  }

  function saveNeedForHint(value: boolean) {
    const lsNeedForHint = getTemporaryStorage<boolean>(
      KEY_OF_NEED_FOR_HINT,
      false,
    );

    lsNeedForHint.value = value;
    lsNeedForHint.set(value);
  }

  async function waitInitializeStore() {
    const checkIsLoaded = (resolve: Resolve<boolean>) => {
      if (isInitialized.value) {
        resolve(true);
        return;
      }

      setTimeout(() => {
        checkIsLoaded(resolve);
      }, 250);
    };

    return new Promise((resolve) => {
      checkIsLoaded(resolve);
    });
  }

  async function getFavoriteStores() {
    const favoriteStores = await storesApi.getStoresByOrder();

    if (favoriteStores.length) {
      const lsFavoritePharmacies = getTemporaryStorage<
        (ILocalStore | (PharmacyInfoItem & { storeId: string }))[] | []
      >(KEY_OF_SAVED_FAVORITE_PHARMACIES, []);

      lsFavoritePharmacies.set(favoriteStores);
      favoritePharmacies.value = favoriteStores;
    }
  }

  return {
    favoriteItems,
    favoritePharmacies,
    savedAddresses,
    selectedGetMethod,
    needForHint,
    isInitialized,

    favoriteCount,
    toggleFavorite,

    favoritePharmacy,
    toggleFavoritePharmacy,
    isFavoritePharmacy,
    removeFavoritePharmacy,
    disableAllAddresses,
    saveAddress,
    deleteAddress,
    changeActiveAddress,
    changeSelectedGetMethod,
    clearFavoriteShippingGroup,
    saveNeedForHint,
    waitInitializeStore,
  };
});
