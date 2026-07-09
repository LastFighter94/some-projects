import { CheckoutPharmacyInfo, MapStoreHouse } from '@/entities/checkout';
import { useCheckoutStore } from '@/entities/checkout/store.ts';
import { ProductExpirationDateType } from '@/entities/product';

// найдем сколько товаров доступно
export function availableCount(
  pharmacy: CheckoutPharmacyInfo,
  storehouses: Array<MapStoreHouse>,
) {
  const checkoutStore = useCheckoutStore();
  let available = 0;
  let availableToday = 0;

  const productsIds = Object.keys(checkoutStore.productIdsQuantity);

  const deliveryStocks = storehouses
    .map((shouse) => shouse.stocks || {})
    .reduce(
      (acc, item) => {
        const productIds = Object.keys(item) || [];

        productIds.forEach((prId) => {
          const stockObject = item[prId] || {};
          const count = stockObject[ProductExpirationDateType.CUSTOMER] || 0;

          if (acc[prId]) {
            acc[prId] += count;
          } else {
            acc[prId] = count;
          }
        });

        return acc;
      },
      {} as { [key: string]: number },
    );

  productsIds.forEach((productId) => {
    const needCount = checkoutStore.productIdsQuantity[productId] || 0;
    const pharmacyStockObject = (pharmacy.stocks || {})[productId] || {};
    const pharmacyStock =
      pharmacyStockObject[ProductExpirationDateType.CUSTOMER] || 0;
    const deliveryStock = deliveryStocks[productId] || 0;

    // посмотрим есть ли нужное кол-во в аптеке и на складе
    if (pharmacyStock + deliveryStock >= needCount) {
      available += needCount;
      // добавляем все остатки какие есть
    } else {
      available += pharmacyStock + deliveryStock;
    }

    // посмотрим есть ли нужное кол-во в аптеке на сегодня
    if (pharmacyStock >= needCount) {
      availableToday += needCount;
      // добавляем все остатки какие есть
    } else {
      availableToday += pharmacyStock;
    }
  });

  return {
    available: available || 0,
    availableToday: availableToday || 0,
  };
}
