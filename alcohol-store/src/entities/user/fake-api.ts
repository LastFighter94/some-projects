/* eslint-disable @typescript-eslint/no-unused-vars */
import { type AxiosRequestConfig } from 'axios';
import { respondMockResult } from '@/app/api/respond-mock-result.ts';
import {
  type UserInterfaceApi,
  type UserResponseData,
  type RefreshRequestData,
  type SendSmsRequestData,
  type SendSmsResponseData,
  type TokenResponseData,
  type VerifySmsRequestData,
  type AuthLinkResponseData,
  type GetTokenFromYandexRequestData,
  type GetTokenFromTinkoffRequestData,
  type UserAgreementsResponseData,
  type GetPaymentCardsData,
  type UserLoyaltyCardResponseData,
  type UserLoyaltyCardHistoryResponseData,
} from '@/entities/user/model';
import { fakeUserIvan } from '@/entities/user/fixtures/user.ts';

export const fakeUserApi: UserInterfaceApi = {
  async getUser(): Promise<UserResponseData> {
    return respondMockResult(fakeUserIvan);
  },
  async sendSms(payload: SendSmsRequestData): Promise<SendSmsResponseData> {
    return respondMockResult({
      expire: 60,
    });
  },
  async saveUser(payload: UserResponseData): Promise<UserResponseData> {
    // eslint-disable-next-line
    console.log('saveUser', payload);
    return null;
  },
  async deleteUser(): Promise<void> {
    // eslint-disable-next-line
    console.log('deleteUser');
  },
  async getUserAgreements(): Promise<UserAgreementsResponseData> {
    return null;
  },
  async saveUserAgreements(
    payload: UserAgreementsResponseData,
  ): Promise<UserAgreementsResponseData> {
    // eslint-disable-next-line
    console.log('saveUserAgreements', payload);
    return null;
  },
  async updateUserAgreements(
    payload: UserAgreementsResponseData,
  ): Promise<UserAgreementsResponseData> {
    // eslint-disable-next-line
    console.log('updateUserAgreements', payload);
    return null;
  },
  refresh(
    payload: RefreshRequestData,
    config: AxiosRequestConfig,
  ): Promise<TokenResponseData> {
    return respondMockResult({
      accessToken: '1',
      refreshToken: '1',
      isNew: false,
    });
  },
  verifySms(payload: VerifySmsRequestData): Promise<TokenResponseData> {
    return respondMockResult({
      accessToken: '1',
      refreshToken: '1',
      isNew: false,
    });
  },
  getTinkoffAuthLink(): Promise<AuthLinkResponseData> {
    return respondMockResult('future link tinkoff id');
  },
  getYandexAuthLink(): Promise<AuthLinkResponseData> {
    return respondMockResult('future link yandex id');
  },
  getTokenFromYandex(
    payload: GetTokenFromYandexRequestData,
  ): Promise<TokenResponseData> {
    return respondMockResult({
      accessToken: '1',
      refreshToken: '1',
      isNew: false,
    });
  },
  getTokenFromTinkoff(
    payload: GetTokenFromTinkoffRequestData,
  ): Promise<TokenResponseData> {
    return respondMockResult({
      accessToken: '1',
      refreshToken: '1',
      isNew: false,
    });
  },
  deleteCardById(id): Promise<void> {
    // eslint-disable-next-line
    console.log('deleteCardById');

    return respondMockResult(undefined);
  },
  getPaymentCards(legalEntityId: string): Promise<GetPaymentCardsData> {
    // eslint-disable-next-line
    console.log('getPaymentCards legalEntityId', legalEntityId);
    return respondMockResult({
      paymentsData: [],
    });
  },
  getUserLoyaltyCard(): Promise<UserLoyaltyCardResponseData> {
    return respondMockResult(null);
  },
  getUserLoyaltyCardHistory(): Promise<UserLoyaltyCardHistoryResponseData> {
    return respondMockResult(null);
  },
};
