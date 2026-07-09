import type { NuxtPage } from '@nuxt/schema';
import { currentPages, routerName } from './model.ts';

export default function router(pages: NuxtPage[]) {
  // нужно мутировать массив pages именно так, чтобы изменить оригинальный массив выше
  pages.splice(0, pages.length);

  // push тоже мутирует оригинальный массив
  pages.push({
    name: routerName.HOME,
    path: currentPages[routerName.HOME],
    file: '@/pages/home',
  });
  pages.push({
    name: routerName.CATALOG,
    path: currentPages[routerName.CATALOG],
    file: '@/pages/catalog',
  });
  pages.push({
    name: routerName.CATALOG_DEVICE,
    path: currentPages[routerName.CATALOG_DEVICE],
    file: '@/pages/catalog-device',
  });
  pages.push({
    name: routerName.CATALOG_EXTRAS,
    path: currentPages[routerName.CATALOG_EXTRAS],
    file: '@/pages/catalog-extras',
  });
  pages.push({
    name: routerName.CATALOG_USER,
    path: currentPages[routerName.CATALOG_USER],
    file: '@/pages/catalog-user',
  });
  pages.push({
    name: routerName.MY_RENT,
    path: currentPages[routerName.MY_RENT],
    file: '@/pages/my-rent',
  });
  pages.push({
    name: routerName.PAYMENTS,
    path: currentPages[routerName.PAYMENTS],
    file: '@/pages/payments',
  });
  pages.push({
    name: routerName.BONUSES,
    path: currentPages[routerName.BONUSES],
    file: '@/pages/bonuses',
  });
  pages.push({
    name: routerName.WORK,
    path: currentPages[routerName.WORK],
    file: '@/pages/work',
  });
  pages.push({
    name: routerName.REPAIR,
    path: currentPages[routerName.REPAIR],
    file: '@/pages/repair',
  });
  pages.push({
    name: routerName.SUCCESS_SUBSCRIPTION,
    path: currentPages[routerName.SUCCESS_SUBSCRIPTION],
    file: '@/pages/success-subscription',
  });
  pages.push({
    name: routerName.FAQ,
    path: currentPages[routerName.FAQ],
    file: '@/pages/faq',
  });
  pages.push({
    name: routerName.SUPPORT,
    path: currentPages[routerName.SUPPORT],
    file: '@/pages/support',
  });
  pages.push({
    name: routerName.DOCUMENTS,
    path: currentPages[routerName.DOCUMENTS],
    file: '@/pages/documents',
  });
  pages.push({
    name: routerName.PROFILE,
    path: currentPages[routerName.PROFILE],
    file: '@/pages/profile',
  });
  pages.push({
    name: routerName.PRINT,
    path: currentPages[routerName.PRINT],
    file: '@/pages/print',
  });

  //
  pages.push({
    name: routerName.AGREEMENT_SERVICE_USE,
    path: currentPages[routerName.AGREEMENT_SERVICE_USE],
    file: '@/pages/agreement-service-use',
  });
  pages.push({
    name: routerName.POLITIC,
    path: currentPages[routerName.POLITIC],
    file: '@/pages/politic',
  });
  pages.push({
    name: routerName.PERSONAL_DATA,
    path: currentPages[routerName.PERSONAL_DATA],
    file: '@/pages/personal-data',
  });
  pages.push({
    name: routerName.RECURRENT,
    path: currentPages[routerName.RECURRENT],
    file: '@/pages/recurrent',
  });

  // страница, для того чтобы проверять функционал
  pages.push({
    name: routerName.TEST,
    path: currentPages[routerName.TEST],
    file: '@/pages/test',
  });
}
