import NoPhoto from '@/public/placeholder/gz/no-photo.png';

export interface ISearchList {
  id: number;
  text: string;
}
export interface IMedicine {
  id: number;
  text: string;
  price: string;
  image: string;
}

export const searchMockList: ISearchList[] = [
  {
    id: 0,
    text: 'армавискон',
  },
  {
    id: 1,
    text: 'армолипид',
  },
  {
    id: 2,
    text: 'армавискон форте',
  },
  {
    id: 3,
    text: 'армавискон платинум',
  },
  {
    id: 4,
    text: 'армавискон',
  },
];

export const medicinesMockData: IMedicine[] = [
  {
    id: 0,
    text: 'Нарине форте Капсулы массой 225 мг 30 шт',
    price: '600 ₽',
    image: NoPhoto,
  },
  {
    id: 1,
    text: 'Лейкопастырь медицинский нетканная основа 25 х 72 мм 20 шт',
    price: '147 ₽',
    image: NoPhoto,
  },
  {
    id: 2,
    text: 'Oral-B 3D White зубная средняя 1 шт',
    price: '251 ₽',
    image: NoPhoto,
  },
];
