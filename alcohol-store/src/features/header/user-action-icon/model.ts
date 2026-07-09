import ProfileIcon from '~/assets/icons/profile.svg';
import HeartIcon from '~/assets/icons/heart.svg';
import CartIcon from '~/assets/icons/cart.svg';
import ChampagneImage from '~/assets/images/champagne.png';
import { currentPages, routerName } from '~/router/model.ts';

export interface UserActionIcon {
  id: number;
  icon: string;
  count?: boolean;
}

interface IProfileLinks {
  path: string;
  name: string;
}

interface IFavoritesDropdownProductsData {
  id: number;
  imageUrl: string;
  country: string;
  name: string;
  price: string;
}

// todo sayad
export const profileLinks: IProfileLinks[] = [
  {
    path: currentPages[routerName.PROFILE_PERSONAL_DATA],
    name: 'Личные данные',
  },
  {
    path: currentPages[routerName.MY_ORGANIZATIONS],
    name: 'Мои организации',
  },
  {
    path: currentPages[routerName.MY_ORDERS],
    name: 'Мои заказы',
  },
  {
    path: currentPages[routerName.MY_ADDRESSES],
    name: 'Мои адреса',
  },
  {
    path: currentPages[routerName.FAVORITES],
    name: 'Избранное',
  },
  {
    path: currentPages[routerName.CLUB_PROGRAM],
    name: 'Клубная программа',
  },
  {
    path: currentPages[routerName.MY_REVIEWS],
    name: 'Отзывы',
  },
  {
    path: currentPages[routerName.WAITING_LIST],
    name: 'Список ожидания',
  },
];

export const favoritesDropdownProductsData: IFavoritesDropdownProductsData[] = [
  {
    id: 0,
    imageUrl: ChampagneImage,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке,  0.75 л',
    price: '2 924',
  },
  {
    id: 1,
    imageUrl: ChampagneImage,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке,  0.75 л',
    price: '11 000',
  },
  {
    id: 2,
    imageUrl: ChampagneImage,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке,  0.75 л',
    price: '67 84',
  },
  {
    id: 3,
    imageUrl: ChampagneImage,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке,  0.75 л',
    price: '2 924',
  },
  {
    id: 4,
    imageUrl: ChampagneImage,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке,  0.75 л',
    price: '3 400',
  },
];

export const userActionsIcons: UserActionIcon[] = [
  {
    id: 1,
    icon: ProfileIcon,
    count: false,
  },
  {
    id: 2,
    icon: HeartIcon,
    count: true,
  },
  {
    id: 3,
    icon: CartIcon,
    count: true,
  },
];
