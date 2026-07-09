import { axios } from '@/app/api';
import declensionOfNum from '~/shared/lib/declension-of-num';
import { getDateWithMonth } from '~/shared/lib/date';
import { serverLog } from '~/shared/lib/server-log.ts';
import {
  type CheckoutProduct,
  type InitialCheckoutResult,
  type ShippingGroup,
  ShippingGroupType,
} from '~/entities/checkout/model/server-model';
import {
  type CheckoutShippingGroup,
  type CheckoutState,
} from '~/entities/checkout/model/our-model';
import type {
  CartItemRequest,
  PreCartDto,
} from '~/entities/cart/model/server-model';

const cartEndpoints = {
  getInitialState: () =>
    axios.post<InitialCheckoutResult>('/api/v2/cart/my', {}),
  preview: () => axios.post<PreCartDto>('/api/v2/cart/my/preview', {}),
  updateProduct: (data: CartItemRequest) =>
    axios.post('/api/v2/cart/my/item', data),
  savePromoCoupon: (couponCode: string | null) =>
    axios.post<void>('/api/v1/cart/my/coupon', { couponCode }),
  clearCart: () => axios.post<void>('/api/v1/cart/my/clear', {}),
};

async function getPreCart(): Promise<PreCartDto | null> {
  try {
    const { data } = await cartEndpoints.preview();
    return data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
    return null;
  }
}

async function getInitialState(): Promise<CheckoutState> {
  let res: CheckoutState = {
    id: '',
    sessionId: '',
    shippingGroups: [],
    shippingMethod: 'UNKNOWN',
    totals: {
      totalProductsCount: 0,
      totalAmount: 0,
      totalBonuses: 0,
      totalStocks: 0,
      totalPrice: 0,
      totalPriceNoDiscount: 0,
      totalDiscount: 0,
      totalDeliveryCost: 0,
    },
  };

  const getGroupName = (
    type: ShippingGroupType,
    group: ShippingGroup,
    hasSelectedStore = false,
    hasSelectedDeliveryTimeslot = false,
  ) => {
    let name = '';

    // eslint-disable-next-line default-case
    switch (type) {
      case ShippingGroupType.UNALLOCATED:
        if (hasSelectedStore) {
          name = 'Нет в выбранной аптеке';
        } else if (hasSelectedDeliveryTimeslot) {
          name = 'Не можем доставить';
        } else {
          name = 'Все товары';
        }
        break;
    }

    if (!name && group.shippingTime && type !== ShippingGroupType.DELIVERY) {
      // секунды
      if (group.shippingTime?.indexOf('s') !== -1) {
        let seconds = Number(group.shippingTime?.replace('s', '')) || 0;

        if (seconds <= 5) {
          seconds = 5;
        }

        name = `Можно забрать через ${seconds} ${declensionOfNum(Number(seconds), ['минуту', 'минуты', 'минут'])}`;
      }

      // минуты
      if (group.shippingTime?.indexOf('m') !== -1) {
        const minutes = group.shippingTime?.replace('m', '');
        name = `Можно забрать через ${minutes} ${declensionOfNum(Number(minutes), ['минуту', 'минуты', 'минут'])}`;
      }

      // часы
      if (group.shippingTime?.indexOf('h') !== -1) {
        const hours = group.shippingTime?.replace('h', '');
        name = `Можно забрать через ${hours} ${declensionOfNum(Number(hours), ['час', 'часа', 'часов'])}`;
      }

      // дни
      if (String(group.shippingTime).indexOf('d') !== -1) {
        if (group.shippingTime === '0d') {
          name = `Нет в этой аптеке`;
        } else {
          const count = group.shippingTime?.replace('d', '');
          const currentDate = new Date();
          const actualDate = currentDate.setDate(
            currentDate.getDate() + Number(count || 0),
          );

          name = `Доставим в аптеку ${getDateWithMonth(new Date(actualDate))}`;
        }
      }
    } else if (!name) {
      name = 'Все товары';
    }

    return name;
  };

  const filterProductLabels = (products: Array<CheckoutProduct>) => {
    return products.map((product) => ({
      ...product,
      labels: [],
    }));
  };

  try {
    const { data } = await cartEndpoints.getInitialState();

    const hasSelectedStore =
      Boolean(data.pickupPoint?.address) && data.shippingMethod === 'PICKUP';

    const hasSelectedDeliveryTimeslot =
      Boolean(data.deliveryInfo?.address) &&
      Boolean(data.deliveryInfo?.timeslot) &&
      Boolean(data.deliveryInfo?.timeslot.storeId) &&
      data.shippingMethod === 'DELIVERY';

    let isUnallocated = true;

    const shippingGroups: Array<CheckoutShippingGroup> = [];

    Object.keys(data.shippingGroups || []).forEach((groupType) => {
      if (groupType !== ShippingGroupType.UNALLOCATED) {
        isUnallocated = false;
      }

      const groups = data.shippingGroups[groupType as ShippingGroupType] || [];

      groups.forEach((group) => {
        const quantity = group.items.reduce((acc, item) => {
          acc += item.quantity;
          return acc;
        }, 0);

        shippingGroups.push({
          shippingTime: group.shippingTime,
          isPickupAnotherDay: Boolean(
            hasSelectedStore &&
              group.shippingTime &&
              String(group.shippingTime).includes('d'),
          ),
          cantPickupGroup: Boolean(
            groupType === ShippingGroupType.UNALLOCATED && hasSelectedStore,
          ),
          cantDeliveryGroup: Boolean(
            groupType === ShippingGroupType.UNALLOCATED &&
              hasSelectedDeliveryTimeslot,
          ),
          items: filterProductLabels(group.items),
          name: getGroupName(
            groupType as ShippingGroupType,
            group,
            hasSelectedStore,
            hasSelectedDeliveryTimeslot,
          ),
          quantity,
          sortIndex: 0,
          groupType,
        } as CheckoutShippingGroup);
      });
    });

    res = {
      ...data,
      shippingGroups,
      isUnallocated,
      totals: data.totals || {
        totalProductsCount: 0,
        totalAmount: 0,
        totalBonuses: 0,
        totalStocks: 0,
        totalPrice: 0,
        totalPriceNoDiscount: 0,
        totalDiscount: 0,
        totalDeliveryCost: 0,
      },
    } as CheckoutState;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function updateProduct(data: CartItemRequest) {
  try {
    await cartEndpoints.updateProduct(data);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}

async function savePromoCoupon(couponCode: string | null): Promise<void> {
  try {
    await cartEndpoints.savePromoCoupon(couponCode);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}

async function clearCart() {
  try {
    await cartEndpoints.clearCart();
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}

export const cartApi = {
  getInitialState,
  getPreCart,
  updateProduct,
  savePromoCoupon,
  clearCart,
};
