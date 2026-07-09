import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import get from 'lodash/get';
import emitter from '@/utils/globalEventEmitter.ts';
import { useUserStore } from '@/store/user.ts';

interface RetryQueueItem {
  resolve: (value?: any) => void;
  reject: (error?: any) => void;
  config: InternalAxiosRequestConfig;
}

const axiosInstance = axios.create();
axiosInstance.defaults.baseURL = '/';

// Create a list to hold the request queue
const refreshAndRetryQueue: RetryQueueItem[] = [];
// Flag to prevent multiple token refresh requests
let isRefreshing = false;

// eslint-disable-next-line
axiosInstance.interceptors.request.use(async (request) => {
  const accessToken = window.localStorage.getItem('accessToken');
  const skipAccessToken = Boolean(request.skipAccessToken);

  if (accessToken && !skipAccessToken) {
    request.headers.Authorization = `Bearer ${accessToken}`;
  }

  return request;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    // это мы сами отменили запрос
    // @ts-ignore-next-line
    // eslint-disable-next-line no-underscore-dangle
    if (error && error.__CANCEL__) {
      return Promise.reject(error);
    }

    const userStore = useUserStore();
    const skipAccessToken = Boolean(get(error, 'config.skipAccessToken', false));
    const originalRequest: InternalAxiosRequestConfig = error.config as InternalAxiosRequestConfig;

    // если какой-то запрос вернул - 401 попробуем рефрешнуть токен и повторить запрос
    if (error.response && error.response.status === 401 && !skipAccessToken) {
      if (!isRefreshing) {
        isRefreshing = true;
        try {
          // Refresh the access token
          const isSuccessRefresh = await userStore.fetchRefresh();

          if (isSuccessRefresh) {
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

          // не удалось рефрешнуть - идем на страницу логина
          const from = `${window.location.pathname}${window.location.search}`;
          window.location.href = `/login?from=${from}`;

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

    // выключили отображение ошибок
    if (get(error, 'config.skipErrors')) {
      return Promise.reject(error);
    }

    const method = get(error, 'config.method', '');
    const url = get(error, 'config.url', '');

    const message1 = get(error, 'response.data.message');
    const message2 = get(error, 'response.data.error.message');
    const message3 = get(error, 'response.statusText');
    const message4 = get(error, 'message');
    const message5 = 'Bad Request';
    const errorCode = get(error, 'response.data.error.code');

    emitter.emit('Axios.Error', {
      title: `${method.toUpperCase()} ${url}`,
      message: message1 || message2 || message3 || message4 || message5,
      errorCode,
    });

    return Promise.reject(error);
  },
);

export default axiosInstance;
