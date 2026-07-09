import { type AxiosRequestConfig } from 'axios';
import {
  type Agreements,
  type ILoyaltyCard,
  type ILoyaltyCardHistory,
  type User,
} from '@/entities/user/model/our-model';
import { InvoiceStatus } from '~/entities/checkout/model/server-model.ts';

export interface UserInterfaceApi {
  getUser: () => Promise<UserResponseData>;
  saveUser: (payload: UserResponseData) => Promise<UserResponseData>;
  deleteUser: () => Promise<void>;
  getUserAgreements: () => Promise<UserAgreementsResponseData>;
  saveUserAgreements: (
    payload: UserAgreementsResponseData,
  ) => Promise<UserAgreementsResponseData>;
  updateUserAgreements: (
    payload: UserAgreementsResponseData,
  ) => Promise<UserAgreementsResponseData>;
  sendSms: (payload: SendSmsRequestData) => Promise<SendSmsResponseData>;
  refresh: (
    payload: RefreshRequestData,
    config: AxiosRequestConfig,
  ) => Promise<TokenResponseData>;
  verifySms: (payload: VerifySmsRequestData) => Promise<TokenResponseData>;
  getTinkoffAuthLink: (phone: string) => Promise<AuthLinkResponseData>;
  getYandexAuthLink: () => Promise<AuthLinkResponseData>;
  getTokenFromYandex: (
    payload: GetTokenFromYandexRequestData,
  ) => Promise<TokenResponseData>;
  getTokenFromTinkoff: (
    payload: GetTokenFromTinkoffRequestData,
  ) => Promise<TokenResponseData>;
  getPaymentCards: (legalEntityId: string) => Promise<GetPaymentCardsData>;
  deleteCardById: (id: string) => Promise<void>;
  getUserLoyaltyCard: () => Promise<UserLoyaltyCardResponseData>;
  getUserLoyaltyCardHistory: () => Promise<UserLoyaltyCardHistoryResponseData>;
}

export type UserResponseData = User | null;

export type UserAgreementsResponseData = Agreements | null;

export type TokenResponseData = null | {
  accessToken: string;
  refreshToken: string;
  isNew: boolean;
};

export type VerifySmsRequestData = null | {
  code: string;
  phone: string;
  firstName?: string;
  birthDate?: string;
};

export type SendSmsResponseData = null | {
  expire: number;
};

export type SendSmsRequestData = null | {
  phone: string;
};

export type RefreshRequestData = null | {
  refreshToken: string;
};

export interface TinkoffAuthLinkResponseData {
  redirectUri: string;
  clientId: string;
  state: string;
}
export type AuthLinkResponseData = null | string;
export interface GetTokenFromYandexRequestData {
  code: string;
}
export interface GetTokenFromTinkoffRequestData {
  code: string;
  state: string;
}

export interface GetPaymentCardsData {
  paymentsData: CardItem[];
}

export interface CardItem {
  id: string;
  invoiceId: string;
  status: InvoiceStatus;
  tokenPaymentMethod: string;
  cardTitle: string;
  cardMask: string;
  cardType: 'MasterCard' | 'Mir' | 'Visa';
  selected: boolean;
  paymentAt: string;
}

export type UserLoyaltyCardResponseData = ILoyaltyCard | null;

export type UserLoyaltyCardHistoryResponseData = ILoyaltyCardHistory | null;
