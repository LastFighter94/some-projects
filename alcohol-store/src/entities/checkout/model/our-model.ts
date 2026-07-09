import type { IconName } from '@yandex/ymaps3-default-ui-theme/dist/types/icons';
import type {
  InitialCheckoutResult,
  ShippingGroup,
} from '~/entities/checkout/model/server-model';
import { ShippingGroupType } from '~/entities/checkout/model/server-model';

export interface CheckoutState
  extends Omit<InitialCheckoutResult, 'shippingGroups'> {
  shippingGroups: Array<CheckoutShippingGroup>;
  savedAddresses?: SavedAddresses[];
  isLoading?: boolean;
  isUnallocated?: boolean;
  paymentsType?: any;
  pickupPoint?: any;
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

export interface SavedAddresses {
  id: string;
  isChosen: boolean;
  address: string;
}
