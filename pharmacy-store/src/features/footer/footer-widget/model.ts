import { RouteLocationRaw } from 'vue-router';
import { routerPath } from '@/router';

export interface ILink {
  name: string;
  href?: RouteLocationRaw;
  method?: Function;
}

export interface IFooterBlockItem {
  title: string;
  links: ILink[];
}

export function footerBlockItems366(): IFooterBlockItem[] {
  return [
    {
      title: 'Помощь',
      links: [
        {
          name: 'Как сделать заказ',
          href: routerPath.howToOrder(),
        },
        {
          name: 'Где получить заказ',
          href: routerPath.aptekiMap(),
        },
        {
          name: 'Вопрос ответ',
          href: routerPath.faq(),
        },
        {
          name: 'Доставка',
          href: routerPath.delivery(),
        },
        {
          name: 'Оплата',
          href: routerPath.paymentTypes(),
        },
        {
          name: 'Обмен и возврат',
          href: routerPath.refund(),
        },
        {
          name: 'Гарантии',
          href: routerPath.warranty(),
        },
      ],
    },
    {
      title: 'Сервис',
      links: [
        {
          name: 'Пользовательское соглашение',
          href: routerPath.polzovatelskoeSoglashenie(),
        },
        {
          name: 'Политика конфиденциальности',
          href: routerPath.privacyPolicy(),
        },
        {
          name: 'Политика рекомендаций',
          href: routerPath.recommendationTechnologies(),
        },
        {
          name: 'Подарочные сертификаты',
          href: routerPath.certificates(),
        },
        {
          name: 'Мобильное приложение',
          href: routerPath.mobileApp(),
        },
        {
          name: 'Партнеры',
          href: routerPath.partners(),
        },
        {
          name: 'Производители',
          href: routerPath.manufacturer(),
        },
        {
          name: 'Действующие вещества',
          href: routerPath.mnn(),
        },
        {
          name: 'Акции',
          href: routerPath.promotion(),
        },
        {
          name: 'Статьи',
          href: routerPath.article(),
        },
      ],
    },
    {
      title: 'О компании',
      links: [
        {
          name: 'О нас',
          href: routerPath.aboutUs(),
        },
        {
          name: 'Контактные данные',
          href: routerPath.contacts(),
        },
        {
          name: 'Топ-менеджмент',
          href: 'https://pharmacychain366.ru/about/corporate/corporate/',
        },
        {
          name: 'Производители',
          href: routerPath.manufacturer(),
        },
        {
          name: 'Размещение рекламы',
          href: routerPath.advertisingPlacement(),
        },
        {
          name: 'Лицензии',
          href: routerPath.licenses(),
        },
        {
          name: 'Вакансии',
          href: routerPath.vacations(),
        },
        {
          name: 'Инвесторам',
          href: 'https://www.pharmacychain366.ru/investors/',
        },
        // {
        //   name: 'Наша команда',
        //   href: routerPath.topMenedzhment(),
        // },
        {
          name: 'Новости',
          href: 'https://pharmacychain366.ru/news/press-relizy/',
        },
      ],
    },
  ];
}

export function footerBlockItemsGz(): IFooterBlockItem[] {
  return [
    {
      title: 'Помощь',
      links: [
        {
          name: 'Как сделать заказ',
          href: routerPath.howToOrder(),
        },
        {
          name: 'Где получить заказ',
          href: routerPath.aptekiMap(),
        },
        {
          name: 'Вопрос ответ',
          href: routerPath.faq(),
        },
        {
          name: 'Доставка',
          href: routerPath.delivery(),
        },
        {
          name: 'Оплата',
          href: routerPath.paymentTypes(),
        },
        {
          name: 'Обмен и возврат',
          href: routerPath.refund(),
        },
        {
          name: 'Гарантии',
          href: routerPath.warranty(),
        },
      ],
    },
    {
      title: 'Сервис',
      links: [
        {
          name: 'Публичная оферта',
          href: routerPath.ofertaPage(),
        },
        {
          name: 'Политика конфиденциальности',
          href: routerPath.privacyPolicy(),
        },
        {
          name: 'Политика рекомендаций',
          href: routerPath.recommendationTechnologies(),
        },
        {
          name: 'Подарочные сертификаты',
          href: routerPath.certificates(),
        },
        {
          name: 'Партнеры',
          href: routerPath.partners(),
        },
        {
          name: 'Производители',
          href: routerPath.manufacturer(),
        },
        {
          name: 'Действующие вещества',
          href: routerPath.mnn(),
        },
        {
          name: 'Акции',
          href: routerPath.promotion(),
        },
        {
          name: 'Статьи',
          href: routerPath.article(),
        },
        {
          name: 'Новости',
          href: routerPath.news(),
        },
      ],
    },
    {
      title: 'О компании',
      links: [
        {
          name: 'О нас',
          href: routerPath.aboutUs(),
        },
        {
          name: 'Контактные данные',
          href: routerPath.contacts(),
        },
        // {
        //   name: 'Наша команда',
        //   href: routerPath.topMenedzhment(),
        // },
        {
          name: 'Топ-менеджмент',
          href: 'https://pharmacychain366.ru/about/corporate/corporate/',
        },
        {
          name: 'Размещение рекламы',
          href: routerPath.advertisingPlacement(),
        },
        {
          name: 'Лицензии',
          href: routerPath.licenses(),
        },
        {
          name: 'Вакансии',
          href: routerPath.vacations(),
        },
        {
          name: 'Аренда помещений',
          href: routerPath.rent(),
        },
      ],
    },
  ];
}

export const getFooterText366 =
  'ООО «АПТЕКА-А.в.е» (115093, г. Москва, ул. Большая Серпуховская, д.48, строение 1, комната 3; ОГРН 1117746309526; ИНН 7705947629)  e-mail: feedback@366.ru';

export const getFooterTextGz =
  'ООО «АПТЕКА-А.в.е-1», ИНН 7714844316, ОГРН 1117746529691, Юридический адрес: 121108, город Москва, муниципальный округ Фили-Давыдково вн.тер.г., ул. Ивана Франко, дом 8, 18-й этаж, помещение № I, комната № 47, офис № 3  e-mail: feedback@gorzdrav.org';
