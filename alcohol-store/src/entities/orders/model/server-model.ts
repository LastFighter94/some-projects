// ---------------------
// CONSTANTS
// ---------------------

import type {
  ServerAbstractPaginationRequest,
  ServerAbstractPaginationResponse,
  ServerBoolean,
  ServerNumber,
  ServerString,
} from '~/app/api';
import type { ISchedule } from '~/entities/stores/model';
import type { FileDto } from '~/entities/product';

export enum OrderStatusCode {
  CHECKED_VALID = 'CHECKED_VALID',
  WAITING_RESERVATION = 'WAITING_RESERVATION',
  AUCTION_PARTNERS = 'AUCTION_PARTNERS',
  CANCELED = 'CANCELED',
  RESERVED = 'RESERVED',
  READY = 'READY',
  COMPLETED = 'COMPLETED',
  NEED_CONFIRMED = 'NEED_CONFIRMED',
  DELIVERING = 'DELIVERING',
}

export enum OrderSortTypes {
  CREATED_AT = 'CREATED_AT',
}

enum OrderClientPlatform {
  WEB = 'WEB',
  IOS = 'IOS',
  ANDROID = 'ANDROID',
  PARTNER_API = 'PARTNER_API',
}

export enum OrderReceivingMethod {
  DELIVERY = 'DELIVERY',
  PICKUP = 'PICKUP',
}

enum OrderReceivingType {
  BOOKING = 'BOOKING',
  SHIP_TO_STORE = 'SHIP_TO_STORE',
  SHIP_FROM_STORE = 'SHIP_FROM_STORE',
}

enum OrderAllowedActions {
  CANCEL = 'CANCEL',
  EXTENSION_STORAGE_PERIOD = 'EXTENSION_STORAGE_PERIOD',
  PAY_ONLINE = 'PAY_ONLINE',
}

enum OrderPaymentStatus {
  NEW = 'NEW',
  WAIT = 'WAIT',
  HOLD = 'HOLD',
  COMPLETED = 'COMPLETED',
  CANCEL = 'CANCEL',
  ERROR = 'ERROR',
}

enum OrderPaymentMethod {
  ONLINE = 'ONLINE',
  UPON_RECEIPT = 'UPON_RECEIPT',
}

enum OrderCarrierName {
  DOSTAVISTA = 'DOSTAVISTA',
  YANDEX = 'YANDEX',
}

enum OrderDeliveryStatus {
  NEW = 'NEW',
  CONFIRMED = 'CONFIRMED',
  IN_DELIVERY = 'IN_DELIVERY',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

// ---------------------
// ENDPOINT RESPONSE
// ---------------------

export type SearchedOrdersResponseData =
  ServerAbstractPaginationResponse<OrderSearchDto> | null;

export interface OrderSearchDto {
  id: number;
  number: ServerString;
  sum: number;
  status: OrderStatus;
  address: ServerString;
  createdAt: string;
}

export interface OrderStatus {
  code: OrderStatusCode;
  description: ServerString;
  fontColor: ServerString;
  backgroundColor: ServerString;
  icon: ServerString;
}

// ---------------------
// ENDPOINT RESPONSE: GET ORDER
// ---------------------

export interface OrderClientDto {
  id: number;
  locale: {
    countryId: ServerString;
    baseStoreId: ServerString;
  } | null;
  customer: OrderCustomer | null;
  status: OrderStatus | null;
  clientPlatform: OrderClientPlatform;
  receivingMethod: OrderReceivingMethod;
  receivingType: OrderReceivingType;
  number: ServerString;
  cartId: ServerString;
  couponCode: ServerString;
  storeId?: ServerString; // !IMPORTANT: THIS PARAM IS DEPRECATED IN THE BACKEND
  store: OrderStoreDto | null;
  paymentType: ServerString;
  shippingTime: ServerString;
  cancelReason: ServerString;
  storagePeriod: ServerString;
  paymentInfo: OrderPaymentInfo | null;
  pickupDetails: OrderPickupDetails | null;
  deliveryDetails: OrderDeliveryDetails | null;
  details: OrderDetails[] | null;
  ofdReceiptUrl: ServerString;
  oneClick: ServerBoolean;
  flexPromoInfo: OrderFlexPromoInfo | null;
  splitReason: ServerString;
  maxProductsPerShippingGroup: ServerNumber;
  allowedActions: OrderAllowedActions[] | null;
  createdAt: string;
  modifiedAt: string;
}

export interface OrderCustomer {
  customerId: ServerString;
  firstName: ServerString;
  lastName: ServerString;
  middleName: ServerString;
  phone: ServerString;
  email: ServerString;
  loyaltyCard: ServerString;
  cardLevel: ServerString;
}

interface OrderStoreDto {
  id: ServerString;
  typeId: ServerString;
  name: ServerString;
  inn: ServerString;
  address: ServerString;
  phone: ServerString;
  email: ServerString;
  latitude: ServerNumber;
  longitude: ServerNumber;
  howToGet: ServerString;
  additionalInfo: ServerString;
  schedule: ISchedule | null;
  brand: OrderBrandInfoDto | null;
}

interface OrderBrandInfoDto {
  id: number;
  logoUrl: ServerString;
  markerColor: ServerString;
}

interface OrderPaymentInfo {
  status: OrderPaymentStatus | null;
  method: OrderPaymentMethod | null;
  amount: ServerNumber;
  overpayment: ServerNumber;
  paymentReminder: ServerNumber;
}

export interface OrderPickupDetails {
  locationId?: ServerString; // !IMPORTANT: THIS PARAM IS DEPRECATED IN THE BACKEND
  store: OrderStoreDto | null;
  address: ServerString;
  latitude: ServerNumber;
  longitude: ServerNumber;
  workTime: ServerString;
  subwayCode: ServerNumber;
  subwayName: ServerString;
  subwayColor: ServerString;
}

interface OrderDeliveryDetails {
  address: ServerString;
  entrance: ServerString;
  floor: ServerString;
  apartment: ServerString;
  latitude: ServerNumber;
  longitude: ServerNumber;
  comment: ServerString;
  entryCode: ServerString;
  timeSlotId: ServerString;
  timeZone: ServerString;
  start: ServerString;
  end: ServerString;
  startWithTimeZone: ServerString;
  endWithTimeZone: ServerString;
  storeId?: ServerString; // !IMPORTANT: THIS PARAM IS DEPRECATED IN THE BACKEND
  store: OrderStoreDto | null;
  storeName: ServerString;
  price: ServerNumber;
  originalPrice: ServerNumber;
  discountValue: ServerNumber;
  discountCode1C: ServerString;
  carrier: OrderCarrierName | null;
  status: OrderDeliveryStatus | null;
  trackingURL: ServerString;
  courierId: ServerString;
  courierFio: ServerString;
  courierPhone: ServerString;
  pickupPoint: OrderDeliveryDetailsPointEntity | null;
  dropOffPoint: OrderDeliveryDetailsPointEntity | null;
  returnPoint: OrderDeliveryDetailsPointEntity | null;
}

interface OrderDeliveryDetailsPointEntity {
  pointId: ServerString;
  deliveryId: ServerString;
  address: ServerString;
  latitude: ServerNumber;
  longitude: ServerNumber;
  plannedDeliveryDateFrom: ServerString;
  plannedDeliveryDateTo: ServerString;
  visitDatetime: ServerString;
}

interface OrderDetails {
  actual: ServerBoolean;
  items: OrderDetailsItem[] | null;
  bonusesHold: ServerNumber;
  bonusesAccrued: ServerNumber;
  total: ServerNumber;
  totals: OrderTotals;
}

export interface OrderDetailsItem {
  product: OrderProductDto | null;
  quantity: ServerNumber;
  priceType: ServerString;
  price: ServerNumber;
  priceNoDiscount: ServerNumber;
  promoDiscount: ServerNumber;
  originalPrice: ServerNumber;
  pcBonusDiscount: ServerNumber;
  discountValue: ServerNumber;
  discountCode: ServerString;
}

interface OrderProductDto {
  productId: ServerString;
  bundleId: ServerString;
  code: ServerString;
  extId: ServerString;
  name: ServerString;
  url: ServerString;
  prescription: ServerBoolean;
  deliveryAvailable: ServerBoolean;
  mainImage: FileDto | null;
  vat: ServerString;
  labels: OrderLabel[] | null;
  markings: OrderMarking[] | null;
  manufacturer: ServerString;
  country: ServerString;
}

interface OrderLabel {
  code: ServerString;
  name: ServerString;
  hint: ServerString;
  link: ServerString;
  priority: ServerNumber;
  file: { [key: string]: string } | null;
  colorText: ServerString;
  colorBackground: ServerString;
  location: ServerString;
  type: ServerString;
}

interface OrderMarking {
  scancode: ServerString;
  tail: ServerString;
  tag1265: ServerString;
}

export interface OrderTotals {
  totalProductsCount: ServerNumber;
  totalAmount: ServerNumber;
  totalPrice: ServerNumber;
  totalDiscount: ServerNumber;
  totalDeliveryCost: ServerNumber;
  totalPriceNoDiscount: ServerNumber;
}

interface OrderFlexPromoInfo {
  success: ServerBoolean;
  programId: ServerString;
  totalDiscount: ServerNumber;
  errorMessage: ServerString;
  appliedPromoCode: ServerString;
}

// ---------------------
// ENDPOINT REQUEST
// ---------------------

export interface SearchedOrdersRequestData
  extends ServerAbstractPaginationRequest {
  sort?: string;
  desc?: boolean;
  filters: {
    status: OrderStatusCode[];
  } | null;
}
