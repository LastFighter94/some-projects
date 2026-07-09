import axios, { AxiosError } from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import get from 'lodash/get';
import { useLocalStorage, useSessionStorage } from '@/shared/lib/browser';
import {
  KEY_OF_ACCESS_TOKEN,
  KEY_OF_ASM_ACCESS_TOKEN,
  KEY_OF_ADMIN_ACCESS_TOKEN,
} from '@/shared/config';
import { id4 } from '@/shared/lib/generate-id.ts';
import { serverLog } from '@/shared/lib/server-log.ts';
import { useUserStore } from '~/entities/user/store.ts';
import { useCityStore } from '~/entities/city';

interface RetryQueueItem {
  resolve: (value?: any) => void;
  reject: (error?: any) => void;
  config: InternalAxiosRequestConfig;
}

const axiosInstance = axios.create();
axiosInstance.defaults.baseURL = '/';
axiosInstance.defaults.withCredentials = true;

// Flag to prevent multiple token refresh requests
let isRefreshing = false;
// Create a list to hold the request queue
const refreshAndRetryQueue: RetryQueueItem[] = [];

// eslint-disable-next-line
axiosInstance.interceptors.request.use(async (request) => {
  const cityStore = useCityStore();

  const activeRegionId = cityStore.activeRegion
    ? cityStore.activeRegion.regionId
    : null;
  const activeCityId = cityStore.activeCity
    ? cityStore.activeCity.cityId
    : null;
  const flexRegionHeader = [
    activeRegionId ? `region=${activeRegionId}` : false,
    activeCityId ? `city=${activeCityId}` : false,
  ].filter(Boolean);

  request.headers['Flex-Locale'] = `country=RU;bs=winestreet.ru`;

  if (!request.headers['Flex-Region']) {
    // request.headers['Flex-Region'] = 'region=msk';
    request.headers['Flex-Region'] = flexRegionHeader.join(';');
  }
  request.headers['Flex-App'] = 'WEB';
  request.headers['x-request-id'] = id4();
  request.headers['Content-Type'] = 'application/json';

  if (process.server) {
    request.baseURL = process.env.NUXT_API_INTERNAL_URL;
  }

  const asmAccess = useSessionStorage<string>(KEY_OF_ASM_ACCESS_TOKEN, '');
  const accessToken = useLocalStorage<string>(KEY_OF_ACCESS_TOKEN, '');
  const adminAccess = useSessionStorage<string>(KEY_OF_ADMIN_ACCESS_TOKEN, '');

  if (
    !process.server &&
    (accessToken.value || asmAccess.value) &&
    !request.skipAccessToken
  ) {
    request.headers['Flex-Auth'] =
      `Bearer ${asmAccess.value || accessToken.value}`;
  }

  if (!process.server && adminAccess.value && !request.skipAccessToken) {
    request.headers['Flex-Admin-Auth'] = `Bearer ${adminAccess.value}`;
  }

  return request;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const userStore = useUserStore();

    // это мы сами отменили запрос
    // @ts-ignore-next-line
    // eslint-disable-next-line no-underscore-dangle
    if (error && error.__CANCEL__) {
      return Promise.reject(error);
    }

    // выключили отображение ошибок
    if (get(error, 'config.skipErrors')) {
      return Promise.reject(error);
    }

    const originalRequest: InternalAxiosRequestConfig =
      error.config as InternalAxiosRequestConfig;
    const skipAccessToken = Boolean(
      get(error, 'config.skipAccessToken', false),
    );

    // если какой-то запрос вернул - 401 попробуем рефрешнуть токен и повторить запрос
    if (error.response && error.response.status === 401 && !skipAccessToken) {
      if (!isRefreshing) {
        isRefreshing = true;
        try {
          // Refresh the access token
          const isSuccessRefresh = await userStore.fetchRefresh();
          // const isSuccessRefresh = false;

          const isAlwaysFalse = false;

          // eslint-disable-next-line no-console
          console.log(isSuccessRefresh);

          // if (isSuccessRefresh) {
          if (isAlwaysFalse) {
            // Retry all requests in the queue with the new token
            refreshAndRetryQueue.forEach(({ config, resolve, reject }) => {
              axiosInstance
                .request(config)
                .then((response) => resolve(response))
                .catch((err) => reject(err));
            });

            // Clear the queue
            refreshAndRetryQueue.length = 0;

            // Retry the original request
            return axiosInstance(originalRequest);
          }

          // Clear the queue
          refreshAndRetryQueue.length = 0;
          // userStore.clearUser();
          // так как все запросы ушли в 401 и мы не смогли рефрешнуть токен
          // мы удалили все токены и рефрешим страницу - как не авторизованный пользователь
          window.location.reload();

          // не удалось рефрешнуть - идем на страницу логина
          // const from = `${window.location.pathname}${window.location.search}`;
          // window.location.href = `/login?from=${from}`;

          return Promise.reject(error);
          // eslint-disable-next-line no-useless-catch
        } catch (refreshError) {
          // Handle token refresh error
          // You can clear all storage and redirect the user to the login page
          throw refreshError;
        } finally {
          isRefreshing = false;
        }
      }

      // Add the original request to the queue
      return new Promise<void>((resolve, reject) => {
        refreshAndRetryQueue.push({ config: originalRequest, resolve, reject });
      });
    }

    const method = get(error, 'config.method', '');
    const url = get(error, 'config.url', '');

    const message1 = get(error, 'response.data.message');
    const message2 = get(error, 'response.statusText');
    const message3 = get(error, 'message');
    const message4 = 'Bad Request';

    // eslint-disable-next-line
    console.error(
      JSON.stringify({
        title: `${method.toUpperCase()} ${url}`,
        message: message1 || message2 || message3 || message4,
      }),
    );

    serverLog(error, true);

    return Promise.reject(error);
  },
);

export default axiosInstance;
