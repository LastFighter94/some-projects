import { SvgIcons } from '~/shared/ui/svg/model';
import { routerName } from '~/router/model.ts';

export interface IbottomNavigationData {
  id: number;
  icon: object;
  text: string;
  link?: routerName;
}

export const bottomNavigationData: IbottomNavigationData[] = [
  { id: 0, icon: SvgIcons.house, text: 'Главная' },
  { id: 1, icon: SvgIcons.burger, text: 'Каталог' },
  { id: 2, icon: SvgIcons.cart, text: 'Корзина', link: routerName.CART },
  {
    id: 3,
    icon: SvgIcons.heartOutlined,
    text: 'Избранное',
    link: routerName.FAVORITES,
  },
  {
    id: 4,
    icon: SvgIcons.profile,
    text: 'Профиль',
    link: routerName.PROFILE_MAIN_PAGE,
  },
];
