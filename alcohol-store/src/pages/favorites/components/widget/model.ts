import { ref } from 'vue';
import image from '~/assets/images/champagne.png';

interface IFavoritesWidgetOffersProductsData {
  id: number;
  imageUrl: string;
}

interface IFavoritesWidgetOffersData {
  id: number;
  name: string;
  visibleCount: number;
  products: IFavoritesWidgetOffersProductsData[];
}

interface IAutocompleteModalOffer {
  id: number;
  label: string;
}

interface IFilterData {
  id: number;
  text: string;
  selected: boolean;
}

export const filters = ref<IFilterData[]>([
  { id: 0, text: 'Шампанское и игристое', selected: false },
  { id: 1, text: 'Безалкогольные напитки', selected: false },
  { id: 2, text: 'Крепкий алкоголь', selected: false },
]);

export const autocompleteModalOffers: IAutocompleteModalOffer[] = [
  { id: 0, label: 'Для коктейлей' },
  { id: 1, label: 'Для дегустации' },
  { id: 2, label: 'Безалкогольные альтернативы' },
];

export const favoritesWidgetOffersProducts: IFavoritesWidgetOffersData[] = [
  {
    id: 0,
    name: 'На день рождения',
    visibleCount: 3,
    products: [
      { id: 0, imageUrl: image },
      { id: 1, imageUrl: image },
      { id: 2, imageUrl: image },
      { id: 3, imageUrl: image },
    ],
  },
  {
    id: 1,
    name: 'Список желаний',
    visibleCount: 3,
    products: [
      { id: 0, imageUrl: image },
      { id: 1, imageUrl: image },
      { id: 2, imageUrl: image },
      { id: 3, imageUrl: image },
      { id: 4, imageUrl: image },
      { id: 5, imageUrl: image },
      { id: 6, imageUrl: image },
      { id: 7, imageUrl: image },
    ],
  },
  {
    id: 2,
    name: 'В подарок',
    visibleCount: 3,
    products: [
      { id: 0, imageUrl: image },
      { id: 1, imageUrl: image },
      { id: 2, imageUrl: image },
    ],
  },
  {
    id: 3,
    name: 'На мероприятие',
    visibleCount: 3,
    products: [
      { id: 0, imageUrl: image },
      { id: 1, imageUrl: image },
      { id: 2, imageUrl: image },
    ],
  },
  {
    id: 4,
    name: 'Дегустация',
    visibleCount: 3,
    products: [
      { id: 0, imageUrl: image },
      { id: 1, imageUrl: image },
      { id: 2, imageUrl: image },
      { id: 3, imageUrl: image },
    ],
  },
];
