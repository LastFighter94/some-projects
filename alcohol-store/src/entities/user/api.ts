import { type AxiosRequestConfig } from 'axios';
import {
  type UserInterfaceApi,
  type UserResponseData,
  type TokenResponseData,
  type VerifySmsRequestData,
  type SendSmsRequestData,
  type SendSmsResponseData,
  type RefreshRequestData,
  type TinkoffAuthLinkResponseData,
  type AuthLinkResponseData,
  type GetTokenFromYandexRequestData,
  type GetTokenFromTinkoffRequestData,
  type UserAgreementsResponseData,
  type GetPaymentCardsData,
  type UserLoyaltyCardResponseData,
  type UserLoyaltyCardHistoryResponseData,
} from '@/entities/user/model';
import { axios } from '@/app/api';
import { TINKOFF_AUTH_LINK } from '~/shared/config/auth.ts';
import { serverLog } from '@/shared/lib/server-log.ts';

export const userApi: UserInterfaceApi = {
  getUser,
  saveUser,
  deleteUser,
  getUserAgreements,
  saveUserAgreements,
  updateUserAgreements,
  sendSms,
  refresh,
  verifySms,
  getTinkoffAuthLink,
  getYandexAuthLink,
  getTokenFromYandex,
  getTokenFromTinkoff,
  getPaymentCards,
  deleteCardById,
  getUserLoyaltyCard,
  getUserLoyaltyCardHistory,
};

const userEndpoints = {
  getUser: () => axios.get<UserResponseData>('/api/v1/user/me'),
  saveUser: (payload: UserResponseData) =>
    axios.put<UserResponseData>('/api/v1/user/me', payload),
  deleteUser: () => axios.delete<void>('/api/v1/user/me'),
  getUserAgreements: () =>
    axios.get<UserAgreementsResponseData>('/api/v1/user/me/agreements'),
  saveUserAgreements: (payload: UserAgreementsResponseData) =>
    axios.post<UserAgreementsResponseData>(
      '/api/v1/user/me/agreements/',
      payload,
    ),
  updateUserAgreement: (payload: UserAgreementsResponseData) =>
    axios.put<UserAgreementsResponseData>(
      '/api/v1/user/me/agreements/',
      payload,
    ),
  refresh: (payload: RefreshRequestData, config: AxiosRequestConfig) =>
    axios.post<TokenResponseData>('/api/v1/auth/refresh', payload, config),
  verifySms: (payload: VerifySmsRequestData) =>
    axios.post<TokenResponseData>('/api/v1/auth/phone/verify', payload),
  sendSms: (payload: SendSmsRequestData) =>
    axios.post<SendSmsResponseData>('/api/v1/auth/phone/sms', payload),
  getTinkoffAuthLink: () =>
    axios.get<TinkoffAuthLinkResponseData>('/api/v1/auth/tinkoff/front-login'),
  getYandexAuthLink: () =>
    axios.get<string>('/api/v1/auth/yandex/front-redirect'),
  getTokenFromYandex: (payload: GetTokenFromYandexRequestData) =>
    axios.get<TokenResponseData>('/api/v1/auth/yandex/callback', {
      params: payload,
    }),
  getTokenFromTinkoff: (payload: GetTokenFromTinkoffRequestData) =>
    axios.get<TokenResponseData>('/api/v1/auth/tinkoff/front-complete', {
      params: payload,
    }),
  getPaymentCards: (legalEntityId: string) =>
    axios.get<GetPaymentCardsData>('/api/v1/user/me/payments', {
      params: { legalEntityId },
    }),
  deleteCardById: (id: string) =>
    axios.delete<void>('/api/v1/user/me/card', {
      params: {
        id,
      },
    }),
  getUserLoyaltyCard: () =>
    axios.get<UserLoyaltyCardResponseData>('/api/v1/user/me/loyalty/info'),
  getUserLoyaltyCardHistory: () =>
    axios.get<UserLoyaltyCardHistoryResponseData>(
      '/api/v1/user/me/loyalty/history',
    ),
};

async function getUser(): Promise<UserResponseData> {
  let res: UserResponseData = null;

  try {
    const { data } = await userEndpoints.getUser();
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function saveUser(payload: UserResponseData): Promise<UserResponseData> {
  let res: UserResponseData = null;

  try {
    const { data } = await userEndpoints.saveUser(payload);
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function deleteUser(): Promise<void> {
  try {
    await userEndpoints.deleteUser();
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}

async function getUserAgreements(): Promise<UserAgreementsResponseData> {
  let res: UserAgreementsResponseData = null;

  try {
    const { data } = await userEndpoints.getUserAgreements();
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function saveUserAgreements(
  payload: UserAgreementsResponseData,
): Promise<UserAgreementsResponseData> {
  let res: UserAgreementsResponseData = null;

  try {
    const { data } = await userEndpoints.saveUserAgreements(payload);
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function updateUserAgreements(
  payload: UserAgreementsResponseData,
): Promise<UserAgreementsResponseData> {
  let res: UserAgreementsResponseData = null;

  try {
    const { data } = await userEndpoints.updateUserAgreement(payload);
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function sendSms(
  pyaload: SendSmsRequestData,
): Promise<SendSmsResponseData> {
  let res: SendSmsResponseData = null;

  try {
    const { data } = await userEndpoints.sendSms(pyaload);
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function verifySms(
  payload: VerifySmsRequestData,
): Promise<TokenResponseData> {
  let res: TokenResponseData = null;

  try {
    const { data } = await userEndpoints.verifySms(payload);
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return Promise.reject(e);
  }

  return res;
}

async function refresh(
  payload: RefreshRequestData,
  config: AxiosRequestConfig,
): Promise<TokenResponseData> {
  let res: TokenResponseData = null;

  try {
    const { data } = await userEndpoints.refresh(payload, config);
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return Promise.reject(e);
  }

  return res;
}

async function getTinkoffAuthLink(
  phone: string,
): Promise<AuthLinkResponseData> {
  let res: AuthLinkResponseData = null;

  try {
    const { data } = await userEndpoints.getTinkoffAuthLink();
    const queryParams = new URLSearchParams({
      response_type: 'code',
      state: data.state,
      client_id: data.clientId,
      redirect_uri: data.redirectUri,
      phone,
      prompt: 'otp',
    }).toString();

    res = `${TINKOFF_AUTH_LINK}?${queryParams}`;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function getYandexAuthLink(): Promise<AuthLinkResponseData> {
  let res: AuthLinkResponseData = null;

  try {
    const { data } = await userEndpoints.getYandexAuthLink();
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function getTokenFromYandex(
  payload: GetTokenFromYandexRequestData,
): Promise<TokenResponseData> {
  try {
    const { data } = await userEndpoints.getTokenFromYandex(payload);

    return data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return Promise.reject(e);
  }
}

async function getTokenFromTinkoff(
  payload: GetTokenFromTinkoffRequestData,
): Promise<TokenResponseData> {
  try {
    const { data } = await userEndpoints.getTokenFromTinkoff(payload);

    return data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return Promise.reject(e);
  }
}

async function getPaymentCards(
  legalEntityId: string,
): Promise<GetPaymentCardsData> {
  try {
    const { data } = await userEndpoints.getPaymentCards(legalEntityId);

    return data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return Promise.reject(e);
  }
}

async function deleteCardById(id: string): Promise<void> {
  try {
    await userEndpoints.deleteCardById(id);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}

async function getUserLoyaltyCard(): Promise<UserLoyaltyCardResponseData> {
  let res: UserLoyaltyCardResponseData = null;

  try {
    const { data } = await userEndpoints.getUserLoyaltyCard();
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function getUserLoyaltyCardHistory(): Promise<UserLoyaltyCardHistoryResponseData> {
  let res: UserLoyaltyCardHistoryResponseData = null;

  try {
    const { data } = await userEndpoints.getUserLoyaltyCardHistory();
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}
