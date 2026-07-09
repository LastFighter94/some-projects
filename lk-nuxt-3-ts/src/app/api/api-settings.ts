import axios, { AxiosError } from 'axios';
import get from 'lodash/get';
import { sha256 } from 'js-sha256';
import { serverLog } from '@/shared/lib/server-log.ts';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';

const axiosInstance = axios.create({});
axiosInstance.defaults.baseURL = '/api/v3';
// axiosInstance.defaults.withCredentials = true;
// этот флаг возможно раскомментировать если делать SSR на points доступных только по авторизации

axiosInstance.interceptors.request.use(async (request) => {
  // const config = useRuntimeConfig();

  const { data } = request;

  const controller = new AbortController();
  request.signal = controller.signal;

  // useRuntimeConfig()
  // Нельзя использовать Nuxt composables внутри глобальных singleton-объектов
  // (axios, socket, eventBus, и т.п.)

  // request.headers['moydevice-client-type'] = config.public.clientType;
  // request.headers['moydevice-app-client'] = config.public.clientType;
  // request.headers['moydevice-app-version'] = config.public.version;
  // request.headers['moydevice-app-name'] = config.public.appType;

  const appName = 'krutikolesa-lk';
  const appVersion = '1.0.0';

  request.headers['moydevice-client-type'] = 2;
  request.headers['moydevice-app-client'] = 2;
  request.headers['moydevice-app-version'] = appVersion;
  request.headers['moydevice-app-name'] = appName;

  // этот момент тоже проработать внимательно - если делать SSR на points доступных только по авторизации
  if (process.client) {
    const globalStore = useGlobalStore();
    const token = globalStore.getTokenValue;

    if (token) {
      request.headers.Authorization = token;
    }
  }

  const hiddenData = data ? JSON.stringify(data) : '';
  const str = `${appName}${appVersion}${hiddenData}VGTrc4MgqiSFVcQyiydEFH58SJN4ZYKzjNWNGcWAdBkT99Qp7XdYXGpm5nUS8a5f`;
  // config.public.appType +
  // config.public.version +
  // hiddenData +
  // config.public.appKey;

  request.headers['x-signature'] = sha256(str).toString();

  if (process.server) {
    // request.baseURL = process.env.NUXT_API_INTERNAL_URL;
    // request.baseURL = 'https://api.moydevice.ru/api/v3';
    request.baseURL = `${process.env.NUXT_API_INTERNAL_URL}/api/v3`;
  }

  // Можно добавить здесь логику про токены, если нужно

  return request;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (get(error, 'config.skipErrors')) {
      return Promise.reject(error);
    }
    serverLog(error, true);
    return Promise.reject(error);
  },
);

export default axiosInstance;
