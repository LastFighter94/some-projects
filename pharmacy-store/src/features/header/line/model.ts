import { RouteLocationRaw } from 'vue-router';
import { routerPath } from '@/router';

export interface ILink {
  name: string;
  href?: RouteLocationRaw;
}

export function headerLineLinksGz(): ILink[] {
  return [
    {
      name: 'Скидки',
      href: routerPath.search({ discount: 'Акция' }),
    },
    {
      name: 'Акции',
      href: routerPath.promotion(),
    },
    {
      name: 'Аренда',
      href: routerPath.rent(),
    },
    {
      name: 'Бонусы',
      href: routerPath.loyaltyProgram(),
    },
    {
      name: 'Сертификаты',
    },
    {
      name: 'Все аптеки',
      href: routerPath.aptekiMap(),
    },
    {
      name: 'Приложение',
      href: routerPath.mobileApp(),
    },
  ];
}

export function headerLineLinksGz366(): ILink[] {
  return [
    {
      name: 'Скидки',
      href: routerPath.search({ discount: 'Акция' }),
    },
    {
      name: 'Акции',
      href: routerPath.promotion(),
    },
    {
      name: 'Мобильное приложение',
      href: routerPath.mobileApp(),
    },
    {
      name: 'Вакансии',
      href: routerPath.vacations(),
    },
    {
      name: 'Клуб 36,6',
      href: routerPath.pravilaProgrammy(),
    },
    {
      name: 'Все аптеки',
      href: routerPath.aptekiMap(),
    },
    // {
    //   name: 'YouTube',
    //   href: 'https://www.youtube.com/@apteka36.6',
    // },
    {
      name: 'Сертификаты',
    },
  ];
}
