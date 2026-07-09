import { defineMultiCacheOptions } from 'nuxt-multi-cache/dist/runtime/serverOptions';
import redisDriver, { RedisOptions } from 'unstorage/drivers/redis';
import { H3Event, getHeader } from 'h3';
import { serverLog } from '@/shared/lib/server-log.ts';

function getCookie(cookies: string, key: string) {
  const matches = cookies.match(
    new RegExp(
      // eslint-disable-next-line
      `(?:^|; )${key.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1')}=([^;]*)`,
    ),
  );
  return matches ? decodeURIComponent(matches[1]) : null;
}

// какие параметры url не должы участвовать для формирования ключа кеша
const ignoreQueryParamNames = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'utm_referrer',
  'ysclid',
  'yclid',
];

// маршруты страниц у которых query параметры зависят от результатов
const catalogRoutes = ['/category/', '/c/', '/search/'];

const redisHost = process.env.REDIS_HOST;
const redisPort = process.env.REDIS_PORT;
let redisClusterList = process.env.REDIS_CLUSTER_LIST;

try {
  if (redisClusterList) {
    redisClusterList = JSON.parse(redisClusterList);
  }
} catch (e) {
  // eslint-disable-next-line
  console.log(e);
}

const redisOptions: RedisOptions =
  redisClusterList && Array.isArray(redisClusterList)
    ? {
        base: 'route:',
        cluster: redisClusterList,
      }
    : {
        base: 'route:',
        host: redisHost,
        // tls: true as any,
        port: Number(redisPort),
        // password: 'REDIS_PASSWORD'
      };

// eslint-disable-next-line
console.log('!!! redisOptions', redisOptions);
// eslint-disable-next-line
console.log('redisClusterList', redisClusterList, typeof redisClusterList);
// eslint-disable-next-line
console.log('process.env.REDIS_CLUSTER_LIST', process.env.REDIS_CLUSTER_LIST);
// eslint-disable-next-line
console.log('process.env.NUXT_THEME', process.env.NUXT_THEME);
// eslint-disable-next-line
console.log('process.env.NUXT_RELEASE', process.env.NUXT_RELEASE);

export default defineMultiCacheOptions({
  data: {
    storage: {
      driver: redisHost
        ? redisDriver({
            ...redisOptions,
            base: 'data:',
          })
        : undefined,
    },
  },
  enabledForRequest(event) {
    return Promise.resolve(!event.path.includes('payload.json'));
  },
  route: {
    storage: {
      driver: redisHost
        ? redisDriver({
            ...redisOptions,
          })
        : undefined,
    },
    // @todo ждем обновления кеша в фоне https://github.com/dulnan/nuxt-multi-cache/issues/54
    // @todo ВАЖНО если меняем эту функцию
    // 1 - нужно запустить сначала npm run postinstall
    // 2 - далее npm run dev
    buildCacheKey: (event: H3Event): string => {
      const cookies = getHeader(event, 'cookie') || '';
      const city = getCookie(cookies, 'city') || '';
      const shippingMethod = getCookie(cookies, 'shippingMethod') || '';
      const storeId = getCookie(cookies, 'storeId') || '';
      // eslint-disable-next-line prefer-const
      let [url, params] = String(event.path).toLowerCase().split('?');
      let cleanParams = params ? String(params) : '';
      const theme = process.env.NUXT_THEME;
      const releaseVersion = process.env.NUXT_RELEASE || 1;
      let pageParams = '';

      if (url === '/') {
        url = 'home';
      }

      // от query параметров не зависит результат страницы
      let ignoreAllParams = false; // всегда ставим на false так как у нас от этого зависит meta тег noindex,nofollow seo.ts 1401 строка
      let isCatalogPage = false;

      catalogRoutes.forEach((catalogRoute) => {
        if (String(url).includes(catalogRoute)) {
          ignoreAllParams = false;
          isCatalogPage = true;
        }
      });

      if (isCatalogPage) {
        pageParams = `shM:${shippingMethod}:storeId:${storeId}`;
      }

      url = String(url).replace(/\//g, '-');

      // уберем лишние параметры из индекса
      if (!params || ignoreAllParams) {
        cleanParams = '';
      } else if (params.length) {
        // уберем всякие utm метки
        try {
          const urlParams = new URLSearchParams(params);

          ignoreQueryParamNames.forEach((paramKey) => {
            urlParams.delete(paramKey);
          });

          cleanParams = urlParams.toString();
        } catch (e) {
          cleanParams = '';
        }
      }

      if (!cleanParams) {
        cleanParams = 'params';
      }

      serverLog(
        `finally cache key = release:${releaseVersion}:theme:${theme}:url:${url}:${cleanParams}:${city}:${pageParams}`,
      );

      return `release:${releaseVersion}:theme:${theme}:url:${url}:${cleanParams}:${city}:${pageParams}`;
    },
  },
});
