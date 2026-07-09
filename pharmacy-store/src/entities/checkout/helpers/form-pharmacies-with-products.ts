import {
  CheckoutPharmacyInfo,
  CheckoutPharmacyProduct,
  CheckoutPharmacyWithProducts,
  CheckoutProduct,
  IPharmacyInfoSchedule, IScheduleDay,
  MapPharmaciesResponse,
  MapStoreHouse,
  PharmacyStock,
} from '@/entities/checkout';
import { availableCount } from '@/pages/checkout/components/checkout-delivery/checkout-map/shared.ts';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { getDateWithMonth } from '@/shared/lib/date.ts';
import { ProductExpirationDateType } from '@/entities/product';

export function formPharmaciesWithProducts(
  checkoutPharmacies: MapPharmaciesResponse,
  productIdsQuantity: { [key: string]: number },
  getProductById: (productId: string) => CheckoutProduct | null,
): Array<CheckoutPharmacyWithProducts> {
  const pharmacies: Array<CheckoutPharmacyWithProducts> = [];
  const productIds = Object.keys(productIdsQuantity);

  checkoutPharmacies.stores.forEach((pharmacy) => {
    const products: Array<CheckoutPharmacyProduct> = productIds
      .map((productId) => {
        const product = getProductById(productId);

        if (!product) {
          return null;
        }

        return {
          productId,
          itemType: product.type,
          groups: getShippingGroups(
            productId,
            pharmacy,
            productIdsQuantity,
            checkoutPharmacies.storehouses,
          ),
        } as CheckoutPharmacyProduct;
      })
      .filter(Boolean) as Array<CheckoutPharmacyProduct>;

    const { available, availableToday } = availableCount(
      pharmacy,
      checkoutPharmacies.storehouses,
    ); // доступное кол-во товаров (в аптеке + на складах)

    pharmacies.push({
      ...pharmacy,
      availableCount: available,
      availableToday,
      isOpened: isWorkNow(pharmacy), // аптека открыта сейчас
      isAllProductsCanTakeToday: canAllProductsCanTakeToday(products), // все товары можно забрать сегодня
      hasOtherDeliveryDates: hasOtherDeliveryDates(products), // есть разные даты доставки
      products,
    });
  });

  return pharmacies;
}

// достанем шиппинг группы
function getShippingGroups(
  productId: string,
  pharmacy: CheckoutPharmacyInfo,
  productIdsQuantity: { [key: string]: number },
  storehouses: Array<MapStoreHouse>,
) {
  const groups: CheckoutPharmacyProduct['groups'] = [];

  const pharmacyStockObject: PharmacyStock =
    (pharmacy.stocks || {})[productId] || {};
  const pharmacyStock =
    pharmacyStockObject[ProductExpirationDateType.CUSTOMER] || 0;
  let leftCount = Number(productIdsQuantity[productId] || 0); // сколько еще нужно нам добрать

  const deliveryStocks = storehouses
    .map((shouse) => {
      const stocks: PharmacyStock = (shouse.stocks || {})[productId] || {};

      return {
        shippingTime: shouse.shippingTime,
        availableCount: stocks[ProductExpirationDateType.CUSTOMER] || 0,
      };
    })
    .reduce(
      (acc, item) => {
        if (acc[item.shippingTime]) {
          acc[item.shippingTime] += item.availableCount;
        } else {
          acc[item.shippingTime] = item.availableCount;
        }

        return acc;
      },
      {} as { [key: string]: number },
    );

  // есть в самой аптеке
  if (pharmacyStock) {
    const count = pharmacyStock >= leftCount ? leftCount : pharmacyStock;

    groups.push({
      isMoreOneDay: false,
      isNotAvailable: false,
      shippingTime: '15m',
      label: getLabel('15m', count),
    });

    leftCount -= count;
  }

  // если еще не все заполнили, будем искать на складах
  if (leftCount > 0) {
    const shippingTimes = Object.keys(deliveryStocks);

    shippingTimes.forEach((shippingTime) => {
      const availableCount = deliveryStocks[shippingTime] || 0;

      if (availableCount && leftCount > 0) {
        const count = availableCount >= leftCount ? leftCount : availableCount;

        groups.push({
          isMoreOneDay: isMoreOneDay(shippingTime),
          isNotAvailable: false,
          shippingTime,
          label: getLabel(shippingTime, count),
        });

        leftCount -= count;
      }
    });
  }

  // в итоге не смогли добрать все кол-во - напишем что не можем доставить
  if (leftCount > 0) {
    groups.push({
      isMoreOneDay: true,
      isNotAvailable: true,
      shippingTime: '0d',
      label: getLabel('0d', leftCount),
    });
  }

  return groups;
}

function isMoreOneDay(date: string) {
  return String(date).indexOf('d') !== -1;
}

function getLabel(date: string, qty: number): string {
  // минуты
  if (String(date).indexOf('m') !== -1) {
    const minutes = date.replace('m', '');
    return `${qty} шт. — через ${minutes} ${declensionOfNum(Number(minutes), ['минуту', 'минуты', 'минут'])}`;
  }

  // часы
  if (String(date).indexOf('h') !== -1) {
    const hours = date.replace('h', '');
    return `${qty} шт. — через ${hours} ${declensionOfNum(Number(hours), ['час', 'часа', 'часов'])}`;
  }

  // дни
  if (String(date).indexOf('d') !== -1) {
    if (date === '0d') {
      return `${qty} шт. — Нет в этой аптеке`;
    }

    const count = date.replace('d', '');
    const currentDate = new Date();
    const actualDate = currentDate.setDate(
      currentDate.getDate() + Number(count || 0),
    );

    return `${qty} шт. — ${getDateWithMonth(new Date(actualDate))}`;
  }

  return '';
}

function canAllProductsCanTakeToday(products: Array<CheckoutPharmacyProduct>) {
  let isAllProductsCanTakeToday = true;

  products.forEach((product) => {
    const deliveryDateShipping = product.groups.find((group) =>
      group.shippingTime.includes('d'),
    );

    if (deliveryDateShipping) {
      isAllProductsCanTakeToday = false;
    }
  });

  return isAllProductsCanTakeToday;
}

function hasOtherDeliveryDates(products: Array<CheckoutPharmacyProduct>) {
  return Boolean(
    products.find((product) => {
      return product.groups.find(
        (group) =>
          group.shippingTime.includes('d') && group.shippingTime !== '0d',
      );
    }),
  );
}

function isWorkNow(pharmacy: CheckoutPharmacyInfo) {
  if (pharmacy.schedule) {
    const now = new Date();
    const currentTime = now.toTimeString().split(' ')[0];
    const currentDay = now
      .toLocaleString('en-US', { weekday: 'long' })
      .toLowerCase() as keyof IPharmacyInfoSchedule;

    const storeSchedule = pharmacy.schedule[currentDay] as IScheduleDay;

    if (storeSchedule && (storeSchedule?.workFrom || storeSchedule?.workTo)) {
      const { workFrom, workTo } = storeSchedule as IScheduleDay;

      return currentTime >= workFrom && currentTime < workTo;
    }

    return false;
  }

  return false;
}
