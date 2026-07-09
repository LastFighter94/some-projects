import {
  DeliveryFormAddress,
  DeliveryTypeEnum,
} from '@/features/header/region-get-method-modal/model';
import { ILocalStore } from '@/entities/stores/model';
import { PharmacyInfoItem } from '@/entities/product';

export interface FavoriteShippingGroup {
  regionId: string;
  storeId?: string;
  cityId?: string;
  deliveryPoints?: IDeliveryPoint[];
  shippingMethod?: DeliveryTypeEnum;
}

export interface IDeliveryPoint {
  address: string;
  entrance: string;
  floor: string;
  apartment: string;
  cordsAddress: string;
  latitude: number;
  longitude: number;
  regionId?: string;
  active: boolean;
}

export type FavoritePharmacy =
  | ILocalStore
  | (PharmacyInfoItem & { storeId: string });

export type DeliveryFormAddressWithActive = DeliveryFormAddress & {
  active: boolean;
};

export interface GetStoreBestParams {
  latitude: number;
  longitude: number;
}

export interface IFavoriteItems {
  productIds: string[];
  bundleIds: string[];
}
