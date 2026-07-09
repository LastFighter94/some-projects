import {
  DeliveryTimeSlot,
  InitialCheckoutResult,
  MapStoreHouse,
  OrderItemType,
  ServerCheckoutPharmacyInfo,
  ServerMapPharmaciesResponse,
  ShippingGroup,
  ShippingGroupType,
} from '@/entities/checkout';
import { IconName } from '@/shared/ui/icon';
import { FormSelectOption } from '@/shared/ui/form/select';
import { ProductSearchDto } from '@/entities/product';

export interface CheckoutState
  extends Omit<InitialCheckoutResult, 'shippingGroups'> {
  shippingGroups: Array<CheckoutShippingGroup>;
  paymentsType?: Payments;
  savedAddresses?: SavedAddresses[];
  isLoading?: boolean;
  isUnallocated?: boolean;
}

export interface RecommendedProductsResponse {
  data: {
    result: ProductSearchDto[];
  };
  localInfo: { baseStoreId: string; countryId: string };
  region: string;
  request_id: string;
  total_count: number;
  used_top_n: boolean;
}

export interface RecommendedProductsRequest {
  codes_1c: string[];
  session_id: string;
}

export interface CheckoutShippingGroup {
  shippingTime: ShippingGroup['shippingTime'];
  items: ShippingGroup['items'];
  name: string;
  quantity: number;
  sortIndex: number;
  groupType: ShippingGroupType;
  isPickupAnotherDay: boolean; // забрать можно будет в другой день
  cantPickupGroup: boolean; // нет товаров в выбранной аптеке
  cantDeliveryGroup: boolean; // невозможно доставить эту группу товаров
}

export interface Payments {
  paymentTime: string;
  paymentType: string;
  icon: IconName;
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

export interface SavedAddresses {
  id: string;
  isChosen: boolean;
  address: string;
}

export type DeliveryType = 'pickup' | 'delivery';

export interface MapPharmaciesRequest {
  productIds?: Array<string>;
  bundleIds?: Array<string>;
  emptyStock: boolean;
}

export interface SelectPharmacyRequest {
  storeId: string;
  pickupType: string;
}

export interface MapPharmaciesResponse
  extends Omit<ServerMapPharmaciesResponse, 'stores' | 'warehouses'> {
  stores: Array<CheckoutPharmacyInfo>;
  storehouses: Array<MapStoreHouse>;
  itemType?: OrderItemType;
}

export interface CheckoutPharmacyInfo
  extends Omit<ServerCheckoutPharmacyInfo, 'locationId'> {
  id: string;
}

export interface CheckoutPharmacyWithProducts extends CheckoutPharmacyInfo {
  availableCount: number; // доступное кол-во товаров (в аптеке + на складах)
  availableToday: number; // доступное кол-во товаров (в аптеке) сегодня
  isOpened: boolean; // аптека открыта сейчас
  isAllProductsCanTakeToday: boolean; // все товары можно забрать сегодня
  hasOtherDeliveryDates: boolean; // есть разные даты доставки
  products: Array<CheckoutPharmacyProduct>;
}

export interface CheckoutPharmacyProduct {
  productId: string;
  itemType: OrderItemType;
  groups: Array<{
    isMoreOneDay: boolean; // ждать день или более
    isNotAvailable: boolean; // эта группа которая говорит что товар недоступен
    shippingTime: string;
    label: string | { customer: number };
  }>;
}

export interface CheckoutDeliveryTimeSlots {
  dropDownList: {
    date: CheckoutDropDownListTimeSlotOption[];
    time: CheckoutDropDownListTimeSlots;
  };
  timeSlotsFromServer: DeliveryTimeSlot[];
}

export type CheckoutDropDownListTimeSlotOption<T = string> = Omit<
  FormSelectOption,
  'value' | 'data'
> & { value: T };

export type CheckoutDropDownListTimeSlot =
  CheckoutDropDownListTimeSlotOption<number> & {
    data: { price: string };
  };

export type CheckoutDropDownListTimeSlots = {
  [key: string]: CheckoutDropDownListTimeSlot[];
};

export interface CheckoutDeliveryForm {
  address: string;
  house: string;
  entrance: string;
  floor: string;
  home: string;
  comment: string;
}
