import {
  CheckoutProduct,
  OrderItemType,
  ShippingGroupType, ShippingMethods,
} from '@/entities/checkout/model/server-model';
import { CheckoutState } from '@/entities/checkout';
import { totals } from '@/entities/checkout/fixtures/totals';
import {
  paymentTypeCard,
  paymentTypeCardWhenDeliver,
  paymentTypeCash,
  paymentTypeCashAndCard,
} from '@/entities/checkout/fixtures/payments';
import { ProductExpirationDateType } from '@/entities/product';
import { savedAddressesFromServer } from '@/entities/checkout/fixtures/savedAddresses';
import { ImageFormatFromServer } from '@/app/api';

const product1: CheckoutProduct = {
  id: '1',
  url: 'test-url',
  code: 'test-code',
  extId: 'test-code',
  name: 'ТераФлю Экстра порошок лимон 10 шт',
  type: OrderItemType.PRODUCT,
  mainImage: {
    name: 'one',
    links: {
      [ImageFormatFromServer.XS]: 'jdEYt5ABmGyLbGh2kHPf-150x150',
      [ImageFormatFromServer.XS_RETINA]: 'jdEYt5ABmGyLbGh2kHPf-150x150',
    },
  },
  price: {
    price: 38,
    priceNoDiscount: 40,
    originalPrice: 120,
    promoDiscount: 12,
    type: ProductExpirationDateType.CUSTOMER,
  },
  priceType: ProductExpirationDateType.CUSTOMER,
  quantity: 2,
  labels: [{ name: 'Доставляем' }],
};

const product2: CheckoutProduct = {
  id: '2',
  url: 'test-url-2',
  code: 'test-code-2',
  extId: 'test-code-2',
  name: 'Экседрин лимон 10 шт',
  type: OrderItemType.PRODUCT,
  mainImage: {
    name: 'two',
    links: {
      [ImageFormatFromServer.XS]: '0gFJ9JABos6DMWMv-KZq-150x150',
      [ImageFormatFromServer.XS_RETINA]: '0gFJ9JABos6DMWMv-KZq-150x150',
    },
  },
  price: {
    price: 433,
    priceNoDiscount: 433,
    originalPrice: 120,
    promoDiscount: 12,
    type: ProductExpirationDateType.CUSTOMER,
  },
  priceType: ProductExpirationDateType.CUSTOMER,
  quantity: 5,
  labels: [
    {
      name: 'Доставляем по рецепту',
      colorBackground: '#666666',
    },
  ],
};

const product3: CheckoutProduct = {
  id: '3',
  url: 'test-url-3',
  code: 'test-code-3',
  extId: 'test-code-3',
  name: 'Дермазин Крем 1 % 50 г',
  type: OrderItemType.PRODUCT,
  mainImage: {
    name: 'three',
    links: {
      [ImageFormatFromServer.XS]: 'fKE_to8BiwfMexq7KLAf-150x150',
      [ImageFormatFromServer.XS_RETINA]: 'fKE_to8BiwfMexq7KLAf-150x150',
    },
  },
  price: {
    price: 74,
    priceNoDiscount: 150,
    originalPrice: 120,
    promoDiscount: 12,
    type: ProductExpirationDateType.CUSTOMER,
  },
  priceType: ProductExpirationDateType.CUSTOMER,
  quantity: 10,
  labels: [{ name: 'Доставляем' }],
};

const product4: CheckoutProduct = {
  id: '4',
  url: 'test-url-4',
  code: 'test-code-4',
  extId: 'test-code-4',
  name: 'ТераФлю Экстра порошок лимон 10 шт',
  type: OrderItemType.PRODUCT,
  mainImage: {
    name: 'four',
    links: {
      [ImageFormatFromServer.XS]: 'jdEYt5ABmGyLbGh2kHPf-150x150',
      [ImageFormatFromServer.XS_RETINA]: 'jdEYt5ABmGyLbGh2kHPf-150x150',
    },
  },
  price: {
    price: 45,
    priceNoDiscount: 56,
    originalPrice: 120,
    promoDiscount: 12,
    type: ProductExpirationDateType.CUSTOMER,
  },
  priceType: ProductExpirationDateType.CUSTOMER,
  quantity: 2,
  labels: [
    { name: 'Доставляем' },
    { name: 'Доставляем по рецепту', colorBackground: '#666666' },
  ],
};

const product5: CheckoutProduct = {
  id: '5',
  url: 'test-url-5',
  extId: 'test-code-5',
  code: 'test-code-5',
  name: 'ТераФлю Экстра порошок лимон 10 шт',
  type: OrderItemType.PRODUCT,
  mainImage: {
    name: 'five',
    links: {
      [ImageFormatFromServer.XS]: 'jdEYt5ABmGyLbGh2kHPf-150x150',
      [ImageFormatFromServer.XS_RETINA]: 'jdEYt5ABmGyLbGh2kHPf-150x150',
    },
  },
  price: {
    price: 67,
    priceNoDiscount: 120,
    originalPrice: 120,
    promoDiscount: 12,
    type: ProductExpirationDateType.CUSTOMER,
  },
  priceType: ProductExpirationDateType.CUSTOMER,
  quantity: 2,
  labels: [],
};

const product6: CheckoutProduct = {
  prescription: true,
  id: '6',
  url: 'test-url-6',
  code: 'test-code-6',
  extId: 'test-extId-6',
  name: 'Дермазин Крем 1 % 50 г',
  type: OrderItemType.PRODUCT,
  mainImage: {
    name: 'six',
    links: {
      [ImageFormatFromServer.XS]: 'fKE_to8BiwfMexq7KLAf-150x150',
      [ImageFormatFromServer.XS_RETINA]: 'fKE_to8BiwfMexq7KLAf-150x150',
    },
  },
  price: {
    price: 96,
    priceNoDiscount: 120,
    originalPrice: 120,
    promoDiscount: 12,
    type: ProductExpirationDateType.CUSTOMER,
  },
  priceType: ProductExpirationDateType.CUSTOMER,
  quantity: 10,
  labels: [
    {
      name: 'Доставляем по рецепту',
      colorBackground: '#F80072',
    },
  ],
};

export const fakeEmptyData: CheckoutState = {
  id: '1',
  sessionId: '2',
  shippingMethod: 'UNKNOWN',
  shippingGroups: [
    {
      shippingTime: '10m',
      items: [],
      name: 'Все товары',
      quantity: 0,
      sortIndex: 0,
      isPickupAnotherDay: false,
      cantPickupGroup: false,
      groupType: ShippingGroupType.UNALLOCATED,
      cantDeliveryGroup: false,
    },
  ],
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

export const fakeDataWith2products: CheckoutState = {
  id: '1',
  sessionId: '2',
  shippingGroups: [
    {
      shippingTime: '10m',
      items: [product1, product2],
      name: 'Все товары',
      quantity: 2,
      sortIndex: 0,
      isPickupAnotherDay: false,
      cantPickupGroup: false,
      groupType: ShippingGroupType.UNALLOCATED,
      cantDeliveryGroup: false,
    },
  ],
  shippingMethod: 'UNKNOWN',
  paymentsType: paymentTypeCashAndCard,
  totals,
};

export const fakeDataWith3products: CheckoutState = {
  id: '1',
  sessionId: '2',
  shippingMethod: 'UNKNOWN',
  shippingGroups: [
    {
      shippingTime: '15m',
      items: [product1, product2, product3],
      name: 'Все товары',
      quantity: 2,
      sortIndex: 0,
      isPickupAnotherDay: false,
      cantPickupGroup: false,
      groupType: ShippingGroupType.UNALLOCATED,
      cantDeliveryGroup: false,
    },
  ],
  paymentsType: paymentTypeCashAndCard,
  totals,
};

export const fakeDataWithPaymentTypeCashAndCard: CheckoutState = {
  id: '1',
  sessionId: '2',
  shippingMethod: 'UNKNOWN',
  shippingGroups: [
    {
      shippingTime: '15m',
      items: [product1, product2, product3],
      name: 'Все товары',
      quantity: 2,
      sortIndex: 0,
      isPickupAnotherDay: false,
      cantPickupGroup: false,
      groupType: ShippingGroupType.UNALLOCATED,
      cantDeliveryGroup: false,
    },
  ],
  paymentsType: paymentTypeCashAndCard,
  totals,
};

export const fakeDataWithPaymentTypeCard: CheckoutState = {
  id: '1',
  sessionId: '2',
  shippingMethod: 'UNKNOWN',
  shippingGroups: [
    {
      shippingTime: '15m',
      items: [product1, product2, product3],
      name: 'Все товары',
      quantity: 2,
      sortIndex: 0,
      isPickupAnotherDay: false,
      cantPickupGroup: false,
      groupType: ShippingGroupType.UNALLOCATED,
      cantDeliveryGroup: false,
    },
  ],
  paymentsType: paymentTypeCard,
  totals,
};

export const fakeDataWithPaymentTypeCash: CheckoutState = {
  id: '1',
  sessionId: '2',
  shippingMethod: 'UNKNOWN',
  shippingGroups: [
    {
      shippingTime: '15m',
      items: [product1, product2, product3],
      name: 'Все товары',
      quantity: 2,
      sortIndex: 0,
      isPickupAnotherDay: false,
      cantPickupGroup: false,
      groupType: ShippingGroupType.UNALLOCATED,
      cantDeliveryGroup: false,
    },
  ],
  paymentsType: paymentTypeCash,
  totals,
};

export const fakeDataWithPaymentTypeCardWhenDeliver: CheckoutState = {
  id: '1',
  sessionId: '2',
  shippingMethod: 'UNKNOWN',
  shippingGroups: [
    {
      shippingTime: '15m',
      items: [product1, product2, product3],
      name: 'Все товары',
      quantity: 2,
      sortIndex: 0,
      isPickupAnotherDay: false,
      cantPickupGroup: false,
      groupType: ShippingGroupType.UNALLOCATED,
      cantDeliveryGroup: false,
    },
  ],
  paymentsType: paymentTypeCardWhenDeliver,
  totals,
};

export const fakeDataWithLabels: CheckoutState = {
  id: '1',
  sessionId: '2',
  shippingMethod: 'UNKNOWN',
  shippingGroups: [
    {
      shippingTime: '15m',
      items: [product4],
      name: 'Все товары',
      quantity: 2,
      sortIndex: 0,
      isPickupAnotherDay: false,
      cantPickupGroup: false,
      groupType: ShippingGroupType.UNALLOCATED,
      cantDeliveryGroup: false,
    },
  ],
  paymentsType: paymentTypeCardWhenDeliver,
  totals,
};

export const fakeDataWithoutLabels: CheckoutState = {
  id: '1',
  sessionId: '2',
  shippingMethod: 'UNKNOWN',
  shippingGroups: [
    {
      shippingTime: '15m',
      items: [product5],
      name: 'Все товары',
      quantity: 2,
      sortIndex: 0,
      isPickupAnotherDay: false,
      cantPickupGroup: false,
      groupType: ShippingGroupType.UNALLOCATED,
      cantDeliveryGroup: false,
    },
  ],
  paymentsType: paymentTypeCardWhenDeliver,
  totals,
};

export const fakeDataWithRecipeRequired: CheckoutState = {
  id: '1',
  sessionId: '2',
  shippingMethod: 'UNKNOWN',
  shippingGroups: [
    {
      shippingTime: '15m',
      items: [product6],
      name: 'Все товары',
      quantity: 2,
      sortIndex: 0,
      isPickupAnotherDay: false,
      cantPickupGroup: false,
      groupType: ShippingGroupType.UNALLOCATED,
      cantDeliveryGroup: false,
    },
  ],
  paymentsType: paymentTypeCardWhenDeliver,
  totals,
};

export const fakeDataWithSelectedPharmacy: CheckoutState = {
  id: '1',
  sessionId: '2',
  shippingMethod: ShippingMethods.UNKNOWN,
  shippingGroups: [
    {
      shippingTime: '15m',
      items: [product1, product2],
      name: 'Можно забирать через 25 минут',
      quantity: 2,
      sortIndex: 0,
      isPickupAnotherDay: false,
      cantPickupGroup: false,
      groupType: ShippingGroupType.PICKUP,
      cantDeliveryGroup: false,
    },
    {
      shippingTime: '2d',
      items: [product3],
      name: 'Доставим 25 сентября',
      quantity: 2,
      sortIndex: 0,
      isPickupAnotherDay: true,
      cantPickupGroup: false,
      groupType: ShippingGroupType.PICKUP,
      cantDeliveryGroup: false,
    },
    {
      shippingTime: '2d',
      items: [product4],
      name: 'Нет в выбранной аптеке',
      quantity: 2,
      sortIndex: 0,
      isPickupAnotherDay: false,
      cantPickupGroup: true,
      groupType: ShippingGroupType.UNALLOCATED,
      cantDeliveryGroup: false,
    },
  ],
  paymentsType: paymentTypeCardWhenDeliver,
  totals,
};

export const fakeDataWithSavedAddresses: CheckoutState = {
  id: '1',
  sessionId: '2',
  shippingGroups: [
    {
      shippingTime: '15m',
      items: [product1, product2],
      name: 'Все товары',
      quantity: 2,
      sortIndex: 0,
      isPickupAnotherDay: false,
      cantPickupGroup: false,
      groupType: ShippingGroupType.UNALLOCATED,
      cantDeliveryGroup: false,
    },
  ],
  shippingMethod: 'UNKNOWN',
  paymentsType: paymentTypeCardWhenDeliver,
  totals,
  savedAddresses: savedAddressesFromServer,
};
