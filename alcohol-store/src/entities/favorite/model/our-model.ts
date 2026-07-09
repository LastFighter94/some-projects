import { type ILocalStore } from '~/entities/stores/model/our-model';
import { type StoresInfoItem } from '~/entities/product/model';
import { DeliveryTypeEnum } from '~/features/header/region-get-method-modal/model';

export type FavoriteStore =
  | ILocalStore
  | (StoresInfoItem & { storeId: string });

export interface GetStoreBestParams {
  latitude: number;
  longitude: number;
}

export interface IFavoriteItems {
  productIds: string[];
  bundleIds: string[];
}

export interface FavoriteShippingGroup {
  regionId: string;
  storeId?: string;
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
