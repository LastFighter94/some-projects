import { THEME } from '@/shared/lib/theme';
import { axios } from '@/app/api';
import { CheckoutInterfaceApi } from '@/entities/checkout/interface-api.ts';
import {
  InitialCheckoutResult,
  SelectPharmacyRequest,
  CheckoutState,
  ShippingGroupType,
  ShippingGroup,
  MapPharmaciesRequest,
  MapPharmaciesResponse,
  ServerMapPharmaciesResponse,
  ServerCheckoutPharmacyInfo,
  CheckoutPharmacyInfo,
  CheckoutShippingGroup,
  DeliveryTimeSlot,
  ServerCheckoutDeliveryCoordinates,
  ServerCheckoutDeliveryInfo,
  InvoiceDto,
  InvoiceResponseDto,
  CheckoutSendOrderResponse,
  ServerCheckoutOrder,
  CheckoutPaymentMethod,
  CheckoutProduct,
  RecommendedProductsRequest,
  RecommendedProductsResponse,
  OrderItemType,
  CheckoutSendOrderResponseFn,
} from '@/entities/checkout/model';
import { CheckoutDeliverOptions } from '@/entities/checkout/fixtures/formSelectionOptions';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { getDateWithMonth } from '@/shared/lib/date.ts';
import { CartItemRequest, CartItemReplaceRequest } from '@/entities/cart';
import { shippingTimeHandler } from './helpers/shipping-time-handler.ts';
import { serverLog } from '@/shared/lib/server-log.ts';
import { productCardAdapter, ProductCardData } from '@/features/product/card';

export const checkoutApi: CheckoutInterfaceApi = {
  getInitialState,
  getMapPharmacies,
  getDeliverOptions,
  selectPharmacy,
  unknownPharmacy,
  clearCart,
  recalculate,
  updateProduct,
  selectDelivery,
  getTimeSlots,
  saveDeliveryInfo,
  savePromoCoupon,
  sendOrder,
  sendPayment,
  getOrder,
  spendBonuses,
  getRecommendedProducts,
  replaceItem,
};

const checkoutEndpoints = {
  getInitialState: () =>
    axios.post<InitialCheckoutResult>('/api/v2/cart/my', {}),
  recalculate: () => axios.post<void>('/api/v1/cart/my/recalc', {}),
  clearCart: () => axios.post<void>('/api/v1/cart/my/clear', {}),
  getMapPharmacies: (data: MapPharmaciesRequest) =>
    axios.post<ServerMapPharmaciesResponse>(
      '/api/v1/delivery/map/region/detail',
      data,
    ),
  getDeliverOptions: () =>
    axios.get<CheckoutDeliverOptions>('/v1/checkout/deliver-options'),
  selectPharmacy: (data: SelectPharmacyRequest) =>
    axios.post<void>('/api/v1/cart/my/pickup', data),
  unknownPharmacy: () => axios.post<void>('/api/v1/cart/my/pickup', {}),
  updateProduct: (data: CartItemRequest) =>
    axios.post('/api/v2/cart/my/item', data),
  replaceItem: (data: CartItemReplaceRequest) =>
    axios.post('/api/v2/cart/my/item/replace', data),

  selectDelivery: () => axios.post<void>('/api/v1/cart/my/delivery', {}),
  getTimeslots: (data: ServerCheckoutDeliveryCoordinates) =>
    axios.post<DeliveryTimeSlot[]>('/api/v1/cart/my/delivery/timeslots', data),
  saveDeliveryInfo: (data: ServerCheckoutDeliveryInfo) =>
    axios.post<void>('/api/v1/cart/my/delivery/info', data),
  savePromoCoupon: (couponCode: string | null) =>
    axios.post<void>('/api/v1/cart/my/coupon', { couponCode }),
  sendOrder: (paymentMethod: CheckoutPaymentMethod) =>
    axios.post<Exclude<CheckoutSendOrderResponse, null>>(
      '/api/v2/oms-client/orders',
      { paymentMethod },
    ),
  sendPayment: (data: InvoiceDto) =>
    axios.post<InvoiceResponseDto>('/api/v3/payment', data),
  getOrder: (orderId: string) =>
    axios.get<ServerCheckoutOrder>(`/api/v1/oms-client/orders/${orderId}`),
  spendBonuses: (spendBonuses: boolean) =>
    axios.patch<void>('/api/v1/cart/my/spend-bonuses', { spendBonuses }),
  getRecommendedProducts: (data: RecommendedProductsRequest) =>
    axios.post<RecommendedProductsResponse>('/api/v1/rs/recommendations', data),
};

async function getRecommendedProducts(
  res: RecommendedProductsRequest,
  theme: THEME,
) {
  try {
    const { data } = await checkoutEndpoints.getRecommendedProducts(res);
    let recommendedProducts: ProductCardData[] | null = [];

    if (data.data) {
      recommendedProducts =
        productCardAdapter.list(
          theme,
          data.data.result,
          'Рекомендуемые товары',
        ) || [];
    }

    return recommendedProducts;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return null;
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
    hasSelectedPharmacy = false,
    hasSelectedDeliveryTimeslot = false,
  ) => {
    let name = '';

    // eslint-disable-next-line default-case
    switch (type) {
      case ShippingGroupType.UNALLOCATED:
        if (hasSelectedPharmacy) {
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
    const { data } = await checkoutEndpoints.getInitialState();

    const hasSelectedPharmacy =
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
            hasSelectedPharmacy &&
              group.shippingTime &&
              String(group.shippingTime).includes('d'),
          ),
          cantPickupGroup: Boolean(
            groupType === ShippingGroupType.UNALLOCATED && hasSelectedPharmacy,
          ),
          cantDeliveryGroup: Boolean(
            groupType === ShippingGroupType.UNALLOCATED &&
              hasSelectedDeliveryTimeslot,
          ),
          items: filterProductLabels(group.items),
          name: getGroupName(
            groupType as ShippingGroupType,
            group,
            hasSelectedPharmacy,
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
    };
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function getMapPharmacies(
  data: MapPharmaciesRequest,
): Promise<MapPharmaciesResponse> {
  const res: MapPharmaciesResponse = {
    stores: [],
    storehouses: [],
    itemType: OrderItemType.PRODUCT,
  };

  if (data.bundleIds?.length) {
    res.itemType = OrderItemType.BUNDLE;
  }

  try {
    const serverData = await checkoutEndpoints.getMapPharmacies(data);

    serverData.data.stores.map((store: ServerCheckoutPharmacyInfo) => {
      return {
        ...store,
        id: store.locationId,
      } as CheckoutPharmacyInfo;
    });

    res.storehouses = serverData.data.warehouses.sort(
      (a, b) => a.rank - b.rank,
    );
    res.stores = serverData.data.stores.map(
      (store: ServerCheckoutPharmacyInfo) => {
        return {
          ...store,
          id: store.locationId,
        } as CheckoutPharmacyInfo;
      },
    );
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function getDeliverOptions(): Promise<CheckoutDeliverOptions> {
  let res: CheckoutDeliverOptions = {
    deliverDateOptions: [],
    deliverTimeOptions: [],
  };

  try {
    const { data } = await checkoutEndpoints.getDeliverOptions();
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function unknownPharmacy(): Promise<void> {
  try {
    await checkoutEndpoints.unknownPharmacy();
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}

async function selectPharmacy(data: SelectPharmacyRequest): Promise<void> {
  try {
    await checkoutEndpoints.selectPharmacy(data);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}

async function clearCart() {
  try {
    await checkoutEndpoints.clearCart();
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}

async function recalculate() {
  try {
    await checkoutEndpoints.recalculate();
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}

async function updateProduct(data: CartItemRequest) {
  try {
    await checkoutEndpoints.updateProduct(data);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}

async function replaceItem(data: CartItemReplaceRequest) {
  try {
    await checkoutEndpoints.replaceItem(data);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    throw e;
  }
}

async function selectDelivery(): Promise<void> {
  try {
    await checkoutEndpoints.selectDelivery();
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}

async function getTimeSlots(
  payload: ServerCheckoutDeliveryCoordinates,
): Promise<DeliveryTimeSlot[] | null> {
  try {
    const { data } = await checkoutEndpoints.getTimeslots(payload);

    return data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

async function saveDeliveryInfo(
  payload: ServerCheckoutDeliveryInfo,
): Promise<boolean> {
  try {
    await checkoutEndpoints.saveDeliveryInfo(payload);
    return true;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
    return false;
  }
}

async function savePromoCoupon(couponCode: string | null): Promise<void> {
  try {
    await checkoutEndpoints.savePromoCoupon(couponCode);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}

async function sendOrder(
  paymentMethod: CheckoutPaymentMethod,
): Promise<CheckoutSendOrderResponseFn> {
  try {
    const { data, config } = await checkoutEndpoints.sendOrder(paymentMethod);

    return { data, config };
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return { data: null };
  }
}

async function sendPayment(
  payload: InvoiceDto,
): Promise<InvoiceResponseDto | null> {
  try {
    const { data } = await checkoutEndpoints.sendPayment(payload);

    return data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

async function getOrder(orderId: string): Promise<ServerCheckoutOrder | null> {
  try {
    const { data } = await checkoutEndpoints.getOrder(orderId);

    return {
      ...data,
      shippingTime: data.shippingTime
        ? shippingTimeHandler(data.shippingTime)
        : data.shippingTime,
    };
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

async function spendBonuses(spendBonuses: boolean): Promise<void> {
  try {
    await checkoutEndpoints.spendBonuses(spendBonuses);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}
