import { RouteLocationRaw } from 'vue-router';
import { routerPath } from '@/router';
import { THEME } from '@/shared/lib/theme';

export interface IMenuItem {
  label: string;
  altLabel?: string;
  link?: RouteLocationRaw;
  auth?: boolean;
  action?: string;
}

export type UserMenu = {
  [key in THEME]: Array<IMenuItem>;
};

export enum Actions {
  LOGOUT = 'LOGOUT',
  LOGIN = 'LOGIN',
}

export const authorizedMenuItems = (): UserMenu => {
  const gzAuthMenu: IMenuItem[] = [
    {
      label: 'Мой профиль',
      altLabel: 'Личный кабинет',
      link: routerPath.myProfile(),
    },
    {
      label: 'Бонусная программа',
      link: routerPath.loyaltyCard(),
    },
    {
      label: 'Мои покупки',
      link: routerPath.myOrders(),
    },
    {
      label: 'Приведи друга',
      link: routerPath.bringFriend(),
    },
    {
      label: 'Избранное',
      link: routerPath.favorites(),
    },
    {
      label: 'Выйти',
      action: Actions.LOGOUT,
    },
  ];

  return {
    [THEME.GZ]: gzAuthMenu,
    [THEME.LOT]: gzAuthMenu,
    [THEME.THIRTY_SIX_SIX]: [
      {
        label: 'Мои заказы',
        altLabel: 'Мои заказы',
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
        action: Actions.LOGOUT,
      },
    ],
  };
};

export const unauthorizedMenuItems = (): UserMenu => {
  const gzUnAuthMenu: IMenuItem[] = [
    {
      label: 'Войти',
      action: Actions.LOGIN,
    },
    {
      label: 'Корзина',
      link: routerPath.checkout(),
    },
    {
      label: 'Избранное',
      link: routerPath.favorites(),
    },
    {
      label: 'Регистрация',
      action: Actions.LOGIN,
    },
  ];

  return {
    [THEME.GZ]: gzUnAuthMenu,
    [THEME.LOT]: gzUnAuthMenu,
    [THEME.THIRTY_SIX_SIX]: [
      {
        label: 'Избранное',
        link: routerPath.favorites(),
      },
      {
        label: 'Войти',
        action: Actions.LOGIN,
      },
      {
        label: 'Регистрация',
        action: Actions.LOGIN,
      },
      {
        label: 'Корзина',
        link: routerPath.checkout(),
      },
    ],
  };
};

export const authPages = ['myProfile', 'myOrders', 'loyalty-card'];
