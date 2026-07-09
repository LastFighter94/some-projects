import {
  PharmacyInfoItem,
  productApi,
  ProductExpirationDateType,
} from '@/entities/product';
import { ProductListMapEventType } from '../model.ts';
import { PharmacyStock } from '@/entities/checkout';

export function useProductsInStock() {
  const pharmaciesByProductId = ref<{ [key: string]: PharmacyInfoItem[] }>({});
  const currentPharmacies = ref<PharmacyInfoItem[]>([]);
  const showMap = ref(false);
  const isLoading = ref(false);
  const currentType = ref<ProductListMapEventType | null>(null);

  const {
    public: { isDefaultTheme },
  } = useRuntimeConfig();

  function onOpenMap(
    productId: string,
    type: ProductListMapEventType,
    useEmptyStock?: boolean,
  ) {
    showMap.value = true;

    if (currentType.value !== type) {
      currentType.value = type;
    } else if (pharmaciesByProductId.value[productId]?.length) {
      currentPharmacies.value = pharmaciesByProductId.value[productId];
      return;
    }

    fetchPharmacies(productId, type, useEmptyStock);
  }

  function onCloseMap() {
    showMap.value = false;
  }

  async function fetchPharmacies(
    productId: string,
    type: ProductListMapEventType,
    useEmptyStock?: boolean,
  ) {
    isLoading.value = true;

    const emptyStock = useEmptyStock
      ? type === 'warehouse'
      : type === 'warehouse' || !isDefaultTheme;

    const { stores, storehouses } = await productApi.getPharmacies(
      productId,
      emptyStock,
    );

    const selectedPriceType = ProductExpirationDateType.CUSTOMER;

    // так же соберем остатки со складов
    const storehousesCount = storehouses.reduce((acc, item) => {
      if (item.stock) {
        const stock = (item.stock as PharmacyStock) || {};

        const price = stock[selectedPriceType] || 0;

        acc += price;
      }

      return acc;
    }, 0);

    isLoading.value = false;

    let list = stores.map((pharmacy) => ({
      ...pharmacy,
      // доступно кол-во в аптеке
      stockCountToday: Number(pharmacy.stock?.[selectedPriceType] || 0),
      // доступно со складов
      stockCount: storehousesCount,
    })) as Array<PharmacyInfoItem>;

    list = list.filter(
      (pharmacy) => pharmacy.stockCount || pharmacy.stockCountToday,
    );

    if (list.length) {
      pharmaciesByProductId.value[productId] = list;
      currentPharmacies.value = list;
    }
  }

  return {
    currentPharmacies,
    showMap,
    isLoading,
    onOpenMap,
    onCloseMap,
  };
}
