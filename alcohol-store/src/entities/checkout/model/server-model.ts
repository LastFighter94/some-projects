import type { ProductDto } from '~/entities/product/model/product';
import type {
  FileDto,
  LabelDto,
  ProductExpirationDateType,
} from '@/entities/product';

export enum ShippingGroupType {
  PICKUP = 'PICKUP',
  SHIP_TO_STORE = 'SHIP_TO_STORE',
  DELIVERY = 'DELIVERY',
  UNALLOCATED = 'UNALLOCATED',
}

export enum InvoiceStatus {
  NEW = 'NEW',
  WAIT = 'WAIT',
  HOLD = 'HOLD',
  COMPLETED = 'Completed',
  CANCEL = 'Cancel',
  ERROR = 'Error',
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

export interface InitialCheckoutResult {
  id: string;
  sessionId: string;
  pickupPoint?: PickupStorePoint | null;
  shippingGroups: {
    [key in ShippingGroupType]?: ShippingGroup[];
  };
  totals?: Totals;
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
  checked?: boolean;
  city?: string;
}

// export interface ServerMapStoresResponse {
//   stores: Array<ServerCheckoutStoreInfo>;
//   warehouses: Array<MapStoreHouse>;
// }

export interface StoreStock {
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

export interface ServerCheckoutStoresInfo {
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
    // [key: string]: StoreStock;
  };
  schedule?: IStoreInfoSchedule;
  brand?: CheckoutInfoItemBrand;
}

export interface IStoreInfoSchedule {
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
    [key: string]: StoreStock;
  };
}

export interface PickupStorePoint {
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

export interface Totals {
  totalProductsCount: number;
  totalAmount: number;
  totalBonuses: number;
  totalStocks: number;
  totalPrice: number;
  totalPriceNoDiscount: number;
  totalDiscount: number;
  totalDeliveryCost: number;
}
