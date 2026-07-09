import { SvgIcons } from '~/shared/ui/svg/model';
import { currentPages, routerName } from '~/router';

export interface HeaderNavbarMenuSubItem {
  label: string;
  link: string;
}

export interface HeaderNavbarMenuItem {
  label: string;
  link?: string;
  list?: HeaderNavbarMenuSubItem[];
}

export interface HeaderNavbarItem {
  id: number;
  label: string;
  menu?: HeaderNavbarMenuItem[];
  icon?: object;
  link?: string;
}

export const headerNavbarItems: HeaderNavbarItem[] = [
  {
    id: 0,
    label: 'Адреса магазинов',
    link: routerName.SHOP_ADDRESSES,
  },
  {
    id: 1,
    label: 'Покупателям',
    menu: [
      { label: 'Доставка, оплата и возврат', link: '/' },
      { label: 'Калькулятор алкоголя', link: routerName.CALCULATOR },
      {
        label: 'Алкоголь на мероприятия',
        list: [
          {
            label: 'Алкоголь на свадьбу',
            link: currentPages[routerName.WEDDING],
          },
          {
            label: 'Алкоголь на день рождения',
            link: currentPages[routerName.BIRTHDAY],
          },
          {
            label: 'Алкоголь на корпоратив',
            link: currentPages[routerName.CORPORATE],
          },
          {
            label: 'Алкоголь на Новый год',
            link: currentPages[routerName.NEW_YEAR],
          },
        ],
      },
      {
        label: 'Клубная программа',
        link: currentPages[routerName.CLUB_PROGRAM],
      },
      { label: 'Акции и новости', link: '/' },
      { label: 'Вопросы и ответы', link: '/' },
      { label: 'Контакты', link: '/' },
      { label: 'О нас', link: routerName.ABOUT_US },
    ],
    icon: SvgIcons.arrowRight,
  },
  {
    id: 2,
    label: 'Для бизнеса',
    menu: [
      { label: 'Корпоративным клиентам', link: '/' },
      { label: 'Поставщикам', link: '/' },
      { label: 'Розничным магазинам', link: '/' },
    ],
    icon: SvgIcons.arrowRight,
  },
];
