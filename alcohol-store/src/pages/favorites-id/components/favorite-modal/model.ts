import ChampagneImage from '~/assets/images/champagne.png';

export interface IFavoriteModalCards {
  id: number;
  productName: string;
  productsCount: string;
  imageUrl: string;
}

export const favoriteModalCards: IFavoriteModalCards[] = [
  {
    id: 0,
    productName: 'На день рождения',
    productsCount: '4',
    imageUrl: ChampagneImage,
  },
  {
    id: 1,
    productName: 'Список желаний',
    productsCount: '8',
    imageUrl: ChampagneImage,
  },
  {
    id: 2,
    productName: 'В подарок',
    productsCount: '3',
    imageUrl: ChampagneImage,
  },
  {
    id: 3,
    productName: 'Дегустация хорошего вина',
    productsCount: '3',
    imageUrl: ChampagneImage,
  },
];
