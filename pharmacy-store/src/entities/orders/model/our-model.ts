import { FileDto, ProductExpirationDateType } from '@/entities/product';
import { ISchedule } from '@/entities/stores/model';

export interface IOrder {
  id?: number;
  locale?: {
    countryId?: string;
    baseStoreId?: string;
  };
  customer?: {
    id?: string;
    firstName?: string;
    lastName?: string;
    middleName?: string;
    phone?: string;
    email?: string;
    loyaltyCard?: string;
  };
  status?: {
    code?: OrderStatusCode;
    description?: string;
    fontColor?: string;
    backgroundColor?: string;
    icon?: string;
  };
  clientPlatform?: string;
  receivingMethod?: string;
  receivingType?: string;
  number?: string;
  ofdReceiptUrl?: string;
  cartId?: string;
  couponCode?: string;
  storeId?: string;
  paymentType?: string;
  shippingTime?: string;
  cancelReason?: string;
  paymentInfo?: {
    status?: paymentMethodsCode;
    method?: string;
  };
  pickupDetails?: {
    locationId?: string;
    address?: string;
    latitude?: number;
    longitude?: number;
    workTime?: string;
    subwayCode?: number;
    subwayName?: string;
    subwayColor?: string;
    store: OrderIdStore;
  };
  deliveryDetails: {
    address?: string;
    entrance?: string;
    floor?: string;
    apartment?: string;
    latitude?: number;
    longitude?: number;
    comment?: string;
    start?: string;
    end?: string;
    storeId?: string;
    storeName?: string;
    price: number;
    carrier?: string;
    store?: OrderIdStore;
  };
  details?: [
    {
      actual?: true;
      items?: IProduct[];
      total?: number;
      totals: {
        totalPrice: number;
      };
    },
  ];
  allowedActions: AllowedActions[];
  storagePeriod: string;
  createdAt?: string;
  modifiedAt?: string;
  store: OrderIdStore;
}

export interface OrderIdStore {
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
  schedule?: ISchedule;
  inn?: string;
}

export interface IProduct {
  product: {
    productId?: string;
    code?: string;
    name?: string;
    url?: string;
    manufacturer?: string;
    country?: string;
    mainImage?: FileDto | null;
    labels?: [
      {
        code?: string;
        name?: string;
        hint?: string;
        link?: string;
        priority?: number;
        file?: {
          additionalProp1?: string;
          additionalProp2?: string;
          additionalProp3?: string;
        };
        colorText?: string;
        colorBackground?: string;
        location?: string;
        type?: string;
      },
    ];
  };
  quantity?: number;
  priceType?: ProductExpirationDateType;
  price?: number;
  priceNoDiscount?: number;
  promoDiscount?: number;
  originalPrice?: number;
  country?: string;
  manufacturer?: string;
}

export interface ISearchedOrder {
  id?: number;
  number?: string;
  sum?: number;
  status?: IOrderStatus;
  createdAt?: string;
}

interface IOrderStatus {
  code?: OrderStatusCode;
  description?: string;
  fontColor?: string;
  backgroundColor?: string;
  icon?: string;
}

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

export enum paymentMethodsCode {
  UPON_RECEIPT = 'UPON_RECEIPT',
  ONLINE = 'ONLINE',
}

export const paymentMethods = {
  UPON_RECEIPT: 'Картой, наличными',
  ONLINE: 'Онлайн',
};

export enum OrderSortTypes {
  CREATED_AT = 'CREATED_AT',
}

export enum AllowedActions {
  CANCEL = 'CANCEL',
  EXTENSION_STORAGE_PERIOD = 'EXTENSION_STORAGE_PERIOD',
  PAY_ONLINE = 'PAY_ONLINE',
}

export interface PaymentOnline {
  orderNumber: string;
  paymentSum: number;
  legalEntityId: string;
  isHold: boolean;
}

export interface PaymentOnlineResponse {
  confirmationUrl: string;
  cardMask: string | null;
  cardTitle: string | null;
  cardType: string | null;
  createdAt: string;
  currency: string;
  description: string;
  invoiceId: string;
  isHold: boolean | null;
  legalEntity: string;
  legalEntityId: string | null;
  modifiedAt: string;
  party: string | null;
  paymentAt: string | null;
  paymentCreatedAt: string;
  paymentId: string;
  paymentSum: number;
  reason: string | null;
  rrn: string | null;
  status: string;
  tokenPaymentMethod: string | null;
  userId: string;
}
