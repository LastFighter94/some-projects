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
  storeInfo: IStoreInfo;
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

export interface IStoreInfo {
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
}

export interface ISchedule {
  scheduleId: string;
  name: string;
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
  workFrom: string;
  workTo: string;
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
