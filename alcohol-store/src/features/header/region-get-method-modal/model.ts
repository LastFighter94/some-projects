export interface DeliveryFormAddress {
  address: string;
  house: string;
  entrance: string;
  floor: string;
  apartment: string;
  cordsAddress: string;
  regionId: string;
  latitude: number;
  longitude: number;
  active: boolean;
}

export type DeliveryType = 'pickup' | 'delivery';

export enum DeliveryTypeEnum {
  PICKUP = 'pickup',
  DELIVERY = 'delivery',
}

export const DeliveryNames = {
  pickup: 'Самовывоз',
  delivery: 'Доставка',
};
