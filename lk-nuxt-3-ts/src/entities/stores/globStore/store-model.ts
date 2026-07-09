import type { UserInfo } from '~/entities/user/model';
import {
  type CatalogDictResponse,
  type CityObj,
} from '~/entities/dictionary/model';

// FIX OF PREVIOUS VERSION то что в примечаниях - избыточно - в прошлом ЛК не было этой части
export interface StateNewSubscription {
  device: number;
  month: number;
  // insurance: boolean;
  // delivery: boolean;
  office: number;
  // extras: any[];
  period: number;
  priceID: number;
  requiredPeriod: number;
  monthTarif: boolean;
  // description: string;
  insurancePrice: number;
}

export interface IGlobalState {
  bonusCount: number;
  isLogoutModalOpen: number;
  token: string;
  currentCity: CityObj | null | undefined;
  currentDevice: number | string | null;
  catalog: CatalogDictResponse | null;
  subscriptionsCount: any;
  appVersion: string;
  client: UserInfo | null;
  clientID: number | null;
  version: any;
  type: any;
  roistat: any;
  errorMessage: any;
  cities: any;
  newSubscription: StateNewSubscription | null;
  hasRedirected: boolean;
}
