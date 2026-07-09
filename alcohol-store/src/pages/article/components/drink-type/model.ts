import image from '~/assets/images/whiskey.png';

interface IDrinkTypesData {
  id: number;
  title: string;
  imageUrl: string;
}

export const drinkTypesData: IDrinkTypesData[] = [
  { id: 0, title: 'Водка', imageUrl: image },
  { id: 1, title: 'Коньяк', imageUrl: image },
  { id: 2, title: 'Белое вино', imageUrl: image },
  { id: 3, title: 'Красное вино', imageUrl: image },
  { id: 4, title: 'Розовое вино', imageUrl: image },
  { id: 5, title: 'Шампанское и игристое', imageUrl: image },
  { id: 6, title: 'Виски', imageUrl: image },
  { id: 7, title: 'Крепкие напитки', imageUrl: image },
];
