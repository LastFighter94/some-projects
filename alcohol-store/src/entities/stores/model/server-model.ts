import type { ServerString } from '~/app/api';

export type StoresResponseData = IStore[] | null;

export interface IStoreBrand {
  id: number;
  logoUrl: string;
  markerColor: string;
}

export interface IStore {
  storeId: string;
  name: string;
  typeId: string;
  inn?: string;
  workTime?: string;
  storeInfo: {
    latitude: number;
    longitude: number;
    regionIds: string[];
    phone: string;
    email: string;
    address: string;
    legalEntityIds: string[];
    baseStoreId: string;
    metros?: IStoreMetro[];
    citiesIds: string[];
    paymentMethod: string;
    additionalInfo: string;
    howToGet: string;
    is24Hour: boolean;
    icon: string;
    partner: string;
    schedule?: ISchedule;
    brand?: IStoreBrand;
  };
  schedule?: ISchedule;
  metros?: [
    {
      metroId: number;
      name: string;
      latitude: number;
      longitude: number;
      color: string;
      activity: boolean;
      prefix: string;
    },
  ];
  id: string;
}

export interface ISchedule {
  scheduleId?: ServerString;
  name: ServerString;
  is24Hour: boolean;
  monday: IDaySchedule;
  tuesday: IDaySchedule;
  wednesday: IDaySchedule;
  thursday: IDaySchedule;
  friday: IDaySchedule;
  saturday: IDaySchedule;
  sunday: IDaySchedule;
}

export interface IDaySchedule {
  workFrom: ServerString;
  workTo: ServerString;
  isWorkingDay: boolean;
}

export interface IStoreMetro {
  metroId: number;
  name: string;
  activity: boolean;
  color: string;
  prefix?: string;
}

export interface StoreQuantity {
  productCode: string;
  storesQuantity: number;
  storesQuantityPartner: number;
}

export interface FavoriteStoreDetail {
  [productId: string]: number;
}
