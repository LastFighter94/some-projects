import type { NuxtPage } from '@nuxt/schema';
import type { RouteLocationNormalized } from 'vue-router';
import {
  currentPages,
  routerRusNameByRouterName,
  routerName,
} from './model.ts';

const pagesClone: NuxtPage[] = [];

pagesClone.push({
  name: routerName.YANDEX_AUTH,
  path: currentPages[routerName.YANDEX_AUTH],
  file: '@/pages/yandex-auth',
});
pagesClone.push({
  name: routerName.TINKOFF_AUTH,
  path: currentPages[routerName.TINKOFF_AUTH],
  file: '@/pages/tinkoff-auth',
});

// базовые страницы
pagesClone.push(
  {
    name: routerName.INDEX,
    path: currentPages[routerName.INDEX],
    file: '@/pages/home',
  },
  {
    name: routerName.PRODUCT_ID,
    path: currentPages[routerName.PRODUCT_ID],
    file: '@/pages/product-id',
  },
  {
    name: routerName.CATALOG,
    path: currentPages[routerName.CATALOG],
    file: '@/pages/product-catalog',
  },
  {
    name: routerName.CATALOG_BY_CATEGORY,
    path: currentPages[routerName.CATALOG_BY_CATEGORY],
    file: '@/pages/product-catalog-category',
  },
  {
    name: routerName.SEARCH_RESULT,
    path: currentPages[routerName.SEARCH_RESULT],
    file: '@/pages/search-result',
  },
  { name: 'feedback', path: '/feedback', file: '@/pages/feedback' },
  {
    name: routerName.CART,
    path: currentPages[routerName.CART],
    file: '@/pages/cart',
  },
  {
    name: routerName.ORDER_REGISTRATION,
    path: currentPages[routerName.ORDER_REGISTRATION],
    file: '@/pages/order-registration',
  },
  {
    name: 'thanks-for-order',
    path: '/thanks-for-order',
    file: '@/pages/thanks-for-order',
  },
  {
    name: routerName.FAVORITES,
    path: currentPages[routerName.FAVORITES],
    file: '@/pages/favorites',
  },
  {
    name: routerName.FAVORITES_ID,
    path: currentPages[routerName.FAVORITES_ID],
    file: '@/pages/favorites-id',
  },
  {
    name: routerName.CALCULATOR,
    path: currentPages[routerName.CALCULATOR],
    file: '@/pages/calculator',
  },
);

// профиль с children
pagesClone.push({
  name: routerName.PROFILE_MAIN_PAGE,
  path: currentPages[routerName.PROFILE_MAIN_PAGE],
  file: '@/pages/profile',
  children: [
    {
      name: routerName.PROFILE_PERSONAL_DATA,
      path: currentPages[routerName.PROFILE_PERSONAL_DATA],
      file: '@/pages/profile/personal-data',
    },
    {
      name: routerName.MY_ORGANIZATIONS,
      path: currentPages[routerName.MY_ORGANIZATIONS],
      file: '@/pages/profile/my-organizations',
    },
    {
      name: routerName.MY_ORDERS,
      path: currentPages[routerName.MY_ORDERS],
      file: '@/pages/profile/my-orders',
    },
    {
      name: routerName.MY_ORDERS_ID,
      path: currentPages[routerName.MY_ORDERS_ID],
      file: '@/pages/profile/my-orders/id',
    },
    {
      name: routerName.MY_ADDRESSES,
      path: currentPages[routerName.MY_ADDRESSES],
      file: '@/pages/profile/my-addresses',
    },
    {
      name: routerName.CLUB_PROGRAM,
      path: currentPages[routerName.CLUB_PROGRAM],
      file: '@/pages/profile/club-program',
    },
    {
      name: routerName.WAITING_LIST,
      path: currentPages[routerName.WAITING_LIST],
      file: '@/pages/profile/waiting-list',
    },
    {
      name: routerName.MY_REVIEWS,
      path: currentPages[routerName.MY_REVIEWS],
      file: '@/pages/profile/my-reviews',
    },
  ],
});

// остальные страницы
pagesClone.push(
  {
    name: routerName.SHOP_ADDRESSES,
    path: '/shop-addresses',
    file: '@/pages/shop-addresses',
  },
  { name: 'shop-id', path: '/shop-id', file: '@/pages/shop-id' },
  {
    name: routerName.BRANDS,
    path: currentPages[routerName.BRANDS],
    file: '@/pages/brands',
  },
  {
    name: routerName.BLOG,
    path: currentPages[routerName.BLOG],
    file: '@/pages/article',
  },
  {
    name: routerName.ARTICLE_SUBVISION,
    path: currentPages[routerName.ARTICLE_SUBVISION],
    file: '@/pages/article/subdivision',
  },
  {
    name: routerName.ARTICLE_GUIDE,
    path: currentPages[routerName.ARTICLE_GUIDE],
    file: '@/pages/article/guides',
  },
  {
    name: routerName.ARTICLE_DRINK_PAGE,
    path: currentPages[routerName.ARTICLE_DRINK_PAGE],
    file: '@/pages/article/drink-page',
  },
  {
    name: routerName.CONTACTS,
    path: currentPages[routerName.CONTACTS],
    file: '@/pages/contacts',
  },
  {
    name: routerName.FAQ,
    path: currentPages[routerName.FAQ],
    file: '@/pages/faq',
  },
  {
    name: routerName.LICENSES,
    path: currentPages[routerName.LICENSES],
    file: '@/pages/licenses',
  },
  {
    name: routerName.POLITIC,
    path: currentPages[routerName.POLITIC],
    file: '@/pages/politic',
  },
  {
    name: routerName.PAYMENT_RETURN,
    path: currentPages[routerName.PAYMENT_RETURN],
    file: '@/pages/payment-return',
  },
  {
    name: routerName.ABOUT_US,
    path: currentPages[routerName.ABOUT_US],
    file: '@/pages/about-us',
  },
  {
    name: routerName.USER_AGREEMENT,
    path: currentPages[routerName.USER_AGREEMENT],
    file: '@/pages/user-agreement',
  },
  {
    name: routerName.ALCOHOL_FOR_HOLIDAYS,
    path: currentPages[routerName.ALCOHOL_FOR_HOLIDAYS],
    file: '@/pages/alcohol-for-holidays',
    children: [
      {
        name: routerName.WEDDING,
        path: currentPages[routerName.WEDDING],
        file: '@/pages/wedding',
      },
      {
        name: routerName.BIRTHDAY,
        path: currentPages[routerName.BIRTHDAY],
        file: '@/pages/birthday',
      },
      {
        name: routerName.CORPORATE,
        path: currentPages[routerName.CORPORATE],
        file: '@/pages/corporate',
      },
      {
        name: routerName.NEW_YEAR,
        path: currentPages[routerName.NEW_YEAR],
        file: '@/pages/new-year',
      },
    ],
  },
  {
    name: routerName.PARTNERS,
    path: currentPages[routerName.PARTNERS],
    file: '@/pages/partners',
  },
  {
    name: routerName.CORPORATE_CLIENTS,
    path: currentPages[routerName.CORPORATE_CLIENTS],
    file: '@/pages/corporate-clients',
  },
);

export default function router(pages: NuxtPage[]) {
  // очищаем оригинальный массив
  pages.splice(0, pages.length);

  pages.push(...pagesClone);
}

const breadCrumbsCache: Record<
  string,
  { name: string; link: { params: any; query: any } }[]
> = {};

// Рекурсивно строим кэш хлебных крошек
function initBreadCrumbs(pages: NuxtPage[], parentPath: string[] = []) {
  // eslint-disable-next-line no-restricted-syntax
  for (const page of pages) {
    const path = [...parentPath, page.name as string]; // путь от верхнего уровня до текущего

    breadCrumbsCache[page.name as string] = [
      {
        name: 'Главная',
        link: {
          name: routerName.INDEX,
          params: {},
          query: {},
        },
      },
      ...path.map((name) => ({
        name: routerRusNameByRouterName[name as routerName],
        link: {
          name,
          params: {},
          query: {},
        },
      })),
    ];

    if (page.children) {
      initBreadCrumbs(page.children, path);
    }
  }
}

// Вызов один раз при старте
initBreadCrumbs(pagesClone);

// Функция для получения хлебных крошек для текущего route
export function getBreadCrumbs(route: RouteLocationNormalized) {
  if (!route.name || route.name === routerName.INDEX) {
    return [{ name: 'Главная', link: currentPages[routerName.INDEX] }];
  }
  return breadCrumbsCache[route.name as string] || [];
}
