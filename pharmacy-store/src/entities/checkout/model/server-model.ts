import { InternalAxiosRequestConfig } from 'axios/index';
import { Totals } from '@/entities/checkout';
import { OrderStatusCode } from '@/entities/orders/model';
import {
  FileDto,
  LabelDto,
  ProductDto,
  ProductExpirationDateType,
} from '@/entities/product';

export enum ShippingGroupType {
  PICKUP = 'PICKUP',
  SHIP_TO_STORE = 'SHIP_TO_STORE',
  DELIVERY = 'DELIVERY',
  UNALLOCATED = 'UNALLOCATED',
}

export enum OrderReceivingType {
  BOOKING = 'BOOKING',
  SHIP_TO_STORE = 'SHIP_TO_STORE',
  SHIP_FROM_STORE = 'SHIP_FROM_STORE',
}
export enum InvoiceStatus {
  NEW = 'NEW',
  WAIT = 'WAIT',
  HOLD = 'HOLD',
  COMPLETED = 'Completed',
  CANCEL = 'Cancel',
  ERROR = 'Error',
}

export enum CheckoutReceivingMethod {
  PICKUP = 'PICKUP',
  DELIVERY = 'DELIVERY',
}

export enum CheckoutPaymentMethod {
  ONLINE = 'ONLINE',
  UPON_RECEIPT = 'UPON_RECEIPT',
}

export enum OrderItemType {
  PRODUCT = 'PRODUCT',
  BUNDLE = 'BUNDLE',
}

export enum CheckoutCouponResult {
  EMPTY = '',
  OK = 'ok',
  FAIL = 'fail',
  UNKNOWN = 'unknown',
  EXPIRED = 'expired',
  INVALID = 'invalid',
}

export enum CheckoutCouponError {
  EMPTY = '',
  USER_ALREADY_REFERRER = 'USER_ALREADY_REFERRER',
  INVALID_REF_CODE = 'INVALID_REF_CODE',
  USER_NOT_VALID = 'USER_NOT_VALID',
}

export enum ShippingMethods {
  UNKNOWN = 'UNKNOWN',
  DELIVERY = 'DELIVERY',
  PICKUP = 'PICKUP',
}

export interface InitialCheckoutResult {
  id: string;
  sessionId: string;
  pickupPoint?: PickupPharmacyPoint | null;
  shippingGroups: {
    [key in ShippingGroupType]?: ShippingGroup[];
  };
  totals: Totals;
  couponCode?: string;
  couponResult?: CheckoutCouponResult;
  deliveryInfo?: ServerCheckoutDeliveryInfo;
  userId?: string;
  shippingMethod: 'UNKNOWN' | 'DELIVERY' | 'PICKUP';
  storeId?: string;
  bonuses?: {
    bonusesAccrued: number;
    bonusesHold: number;
    bonusesTotal: number;
    maxBonusDiscount: number;
    spendBonuses: false;
    precalculatedBonuses: number;
  };
  flexPromoInfo?: {
    success: boolean;
    programId: string;
    totalDiscount: number;
    appliedPromoCode: string;
    couponError?: CheckoutCouponError;
  };
}

export interface ShippingGroup {
  shippingTime?: string;
  items: Array<CheckoutProduct>;
}

export interface CheckoutProduct {
  id: string;
  code: string;
  extId: string;
  name: string;
  url: string;
  type: OrderItemType;
  mainImage?: FileDto | null;
  quantity: number;
  price: {
    price: number;
    priceNoDiscount?: number;
    originalPrice: number;
    promoDiscount: number;
    type: ProductExpirationDateType;
  };
  priceType: ProductExpirationDateType;
  labels: Array<LabelDto>;
  deliveryAvailable?: boolean;
  prescription?: boolean;
  products?: ProductDto[];
}

export interface ServerMapPharmaciesResponse {
  stores: Array<ServerCheckoutPharmacyInfo>;
  warehouses: Array<MapStoreHouse>;
}

export interface PharmacyStock {
  dis45?: number;
  dis23?: number;
  dis11?: number;
  customer?: number;
}

export interface CheckoutInfoItemBrand {
  id: number;
  logoUrl: string;
  markerColor: string;
}

export interface ServerCheckoutPharmacyInfo {
  locationId: string;
  latitude: number;
  longitude: number;
  address: string;
  workTime: string;
  is24Hour?: boolean;
  name: string;
  subway?: {
    code: number;
    color: string;
    name: string;
  };
  stocks?: {
    [key: string]: PharmacyStock;
  };
  schedule?: IPharmacyInfoSchedule;
  brand?: CheckoutInfoItemBrand;
}

export interface IPharmacyInfoSchedule {
  monday: IScheduleDay;
  tuesday: IScheduleDay;
  wednesday: IScheduleDay;
  thursday: IScheduleDay;
  friday: IScheduleDay;
  saturday: IScheduleDay;
  sunday: IScheduleDay;
  is24Hour?: boolean;
}

export interface IScheduleDay {
  workFrom: string;
  workTo: string;
}

export interface MapStoreHouse {
  locationId: string;
  name: string;
  rank: number;
  shippingTime: string;
  stocks?: {
    [key: string]: PharmacyStock;
  };
}

export interface PickupPharmacyPoint {
  name: string;
  address: string;
  latitude: number;
  locationId: string;
  longitude: number;
  subway?: {
    code: number;
    name: string;
    color: string;
  };
  brand?: CheckoutInfoItemBrand;
  subwayCode?: number;
  subwayName?: string;
  subwayColor?: string;
  workTime: string;
  store: CheckoutOrderStore;
  schedule: string;
  storagePeriod: number;
}

export interface DeliveryTimeSlot {
  start?: string;
  end?: string;
  storeId: string;
  storeInn: string;
  storeName: string;
  price: number;
  carrier: string;
}

export interface ServerCheckoutDeliveryCoordinates {
  address: string;
  latitude: number;
  longitude: number;
  storeId?: string;
}

export interface ServerCheckoutDeliveryInfo {
  address: string;
  entrance: string;
  floor: string;
  apartment: string;
  latitude: number;
  longitude: number;
  comment: string;
  timeslot: DeliveryTimeSlot;
}

export interface InvoiceDto {
  paymentSum: number;
  currency: string;
  isHold: boolean;
  callBackUrl: string;
  isPaymentMethodSave: boolean;
  legalEntityId?: number;
  orderNumber?: string;
  invoiceId?: string;
  description?: string;
}

export interface InvoiceResponseDto {
  createdAt?: string;
  modifiedAt?: string;
  invoiceId: string;
  paymentId: string;
  status: InvoiceStatus;
  paymentSum: number;
  currency: string;
  tokenPaymentMethod?: string;
  isHold: boolean;
  cardTitle?: string;
  cardMask?: string;
  party?: string;
  reason?: string;
  rrn?: string;
  cardType?: string;
  description?: string;
  legalEntity?: string;
  paymentCreatedAt?: string;
  paymentAt?: string;
  confirmationUrl: string;
}

export interface ServerCheckoutOrder {
  cancelReason: null;
  cartId: string;
  clientPlatform: string;
  couponCode: string | null;
  createdAt: string;
  customer: CheckoutOrderCustomer;
  deliveryDetails?:
    | (Omit<ServerCheckoutDeliveryInfo, 'timeslot'> & DeliveryTimeSlot)
    | {
        address: string | null;
        entrance: string | null;
        floor: string | null;
        apartment: string | null;
        latitude: number | null;
        longitude: number | null;
        comment: string | null;
        start: string | null;
        end: string | null;
        storeId: string | null;
        storeName: string | null;
        price: number | null;
        carrier: string | null;
      }
    | null;
  details: CheckoutOrderActualDetail[];
  id: number;
  locale: { countryId: string; baseStoreId: string };
  modifiedAt: string;
  number: string;
  paymentInfo: { status: string | null; method: CheckoutPaymentMethod } | null;
  paymentType: null;
  pickupDetails?: PickupPharmacyPoint | null;
  receivingMethod: CheckoutReceivingMethod;
  receivingType: string;
  shippingTime: string | null;
  status: {
    code: OrderStatusCode;
    description: null;
    fontColor: null;
    backgroundColor: null;
    icon: null;
  };
  storeId: string | null;
  store: CheckoutOrderStore;
  splitReason?: string;
  maxProductsPerShippingGroup?: string;
}

export interface CheckoutOrderStore {
  additionalInfo?: string | null;
  address: string;
  email?: string;
  howToGet?: string;
  id: string;
  latitude: number;
  longitude: number;
  name: string;
  phone?: string;
  workTime?: string | null;
  schedule?: IPharmacyInfoSchedule;
}

export interface CheckoutOrderCustomer {
  customerId: string;
  firstName: string | null;
  lastName: string | null;
  middleName: string | null;
  phone: string | null;
  email: string | null;
}

export interface CheckoutOrderActualDetail {
  actual: boolean;
  items: CheckoutOrderDetail[];
  bonusesHold: number | null;
  bonusesAccrued: number | null;
  total: number;
  totals?: ITotals;
}

interface ITotals {
  totalAmount: number;
  totalDeliveryCost: number;
  totalDiscount: number;
  totalPrice: number;
  totalPriceNoDiscount: number;
  totalProductsCount: number;
}

export interface CheckoutOrderDetail {
  product: Omit<CheckoutOrderProduct, 'code'> & {
    code: string | null;
    country?: string;
    manufacturer?: string;
  };
  quantity: number;
  priceType: ProductExpirationDateType;
  price: number;
  priceNoDiscount: number;
  promoDiscount: number;
  originalPrice: number;
}
export interface CheckoutOrderProduct {
  id: string;
  extId?: string; // нужно попросить добавить бек
  code: string;
  name: string;
  url: string;
  mainImage?: FileDto | null;
  labels: LabelDto[];
  country?: string;
  manufacturer?: string;
}
export type CheckoutSendOrderResponse = {
  orders: ServerCheckoutOrder[];
} | null;

export type CheckoutSendOrderResponseFn<D = any> = {
  data: CheckoutSendOrderResponse;
  config?: InternalAxiosRequestConfig<D>;
};
