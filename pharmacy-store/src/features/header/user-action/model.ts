import { RouteLocationRaw } from 'vue-router';
import { IconName } from '@/shared/ui/icon';
import { THEME } from '@/shared/lib/theme';
import { routerPath } from '@/router';

export interface IMenuItem {
  label: string;
  icon?: IconName;
  link?: RouteLocationRaw;
  action?: string;
}

export type AccountMenu = {
  [key in THEME]: Array<IMenuItem>;
};

export enum AccountMenuActions {
  LOGOUT = 'LOGOUT',
}

const gzAccountMenuItems: Array<IMenuItem> = [
  {
    label: 'Мой профиль',
    link: routerPath.myProfile(),
    icon: IconName.PROFILE,
  },
  {
    label: 'Бонусная программа',
    link: routerPath.loyaltyCard(),
    icon: IconName.BONUS_CIRCLES,
  },
  {
    label: 'Мои покупки',
    link: routerPath.myOrders(),
    icon: IconName.BASKET,
  },
  {
    label: 'Приведи друга',
    link: routerPath.bringFriend(),
    icon: IconName.GIFT_2,
  },
  {
    label: 'Избранное',
    link: routerPath.favorites(),
    icon: IconName.STAR,
  },
  {
    label: 'Выйти',
    action: AccountMenuActions.LOGOUT,
    icon: IconName.EXIT,
  },
];
export const accountMenuItems = (): AccountMenu => ({
  [THEME.GZ]: gzAccountMenuItems,
  [THEME.LOT]: gzAccountMenuItems,
  [THEME.THIRTY_SIX_SIX]: [
    {
      label: 'Мои заказы',
      link: routerPath.myOrders(),
    },
    {
      label: 'Личные данные',
      link: routerPath.myProfile(),
    },
    {
      label: 'Клубная карта 36,6',
      link: routerPath.loyaltyCard(),
    },
    // {
    //   label: 'Приведи друга',
    //   link: routerPath.bringFriend(),
    // },
    {
      label: 'Избранное',
      link: routerPath.favorites(),
    },
    {
      label: 'Выйти',
      action: AccountMenuActions.LOGOUT,
    },
  ],
});
