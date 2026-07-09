import NoPhoto from '@/public/placeholder/gz/no-photo.png';

export interface IProduct {
  id: string;
  name: string;
  cost: string;
  count: number;
  image: string;
  country?: string;
  manufacturer?: string;
  expiration?: string;
}

export interface IOrder {
  id: string;
  number: string;
  sum: string;
  status: string;
  createdDate: string;
  dateTo: string;
  owner: string;
  ownerPhone: string;
  address: string;
  howToGet?: string;
  metro?: string;
  metroColor?: string;
  workTime: string;
  phone: string;
  paymentMethod: string;
  products: IProduct[];
}

export interface IPharmacy {
  id: string;
  latitude: number;
  longitude: number;
}

export const pharmacies: IPharmacy[] = [
  {
    id: '11',
    latitude: 55.752,
    longitude: 37.61,
  },
];

export enum GetMethods {
  DELIVERY = 'DELIVERY',
  PICKUP = 'PICKUP',
}

export enum PAYMENT_METHOD {
  ONLINE = 'ONLINE',
}
export enum PAYMENT_METHOD_TEXT {
  ONLINE = 'Онлайн',
}

export const orders: IOrder[] = [
  {
    id: '1',
    number: '003-573252676',
    sum: '1700 ₽',
    status: 'Готов к выдаче',
    createdDate: '16 сент. 2024 г.',
    dateTo: '21 сентября',
    owner: 'Тестов Тест Тестович',
    ownerPhone: '+7 9998887744',
    address: '36,6 Аптека №318. г. Дмитров, ул. Профессиональная, д. 7',
    howToGet:
      'От Савёловского вокзала, доехать на электричке до станции "Дмитров" - время в пути 1 час 20 мин. От станции пройти пешком до остановки "Вокзал", сесть на автобус №30, 38, 56, 26, 53, 45, 54, 51, 40, 63, 55, 25 и доехать до остановки "Микрорайон Аверьянова". Перейти дорогу. Аптека расположена в ТЦ "Дмитровский"',
    metro: 'Алтуфьево',
    metroColor: 'C5005B',
    workTime: 'ПН-ВС с 09:00 до 22:00',
    phone: '+7(495)797-63-36',
    paymentMethod: 'картой, наличными',
    products: [
      {
        id: '1',
        name: 'ТераФлю Экстра от гриппа и простуды Порошок для приготовления раствора для приема внутрь лимон 10 шт',
        cost: '890 ₽',
        count: 1,
        image: NoPhoto,
        country: 'Швеция',
        manufacturer: 'Johnson & Johnson',
        expiration: 'Длительный срок годности',
      },
      {
        id: '2',
        name: 'Солпадеин Экспресс Таблетки растворимые 65 мг + 500 мг 12 шт',
        cost: '405 ₽',
        count: 2,
        image: NoPhoto,
        country: 'Индия',
        manufacturer: 'Mercedes',
        expiration: 'Длительный срок годности',
      },
    ],
  },
  {
    id: '2',
    number: '003-573252676',
    sum: '890 ₽',
    status: 'Отменен',
    createdDate: '16 сент. 2024 г.',
    dateTo: '21 сентября',
    owner: 'Тестов Тест Тестович',
    ownerPhone: '+7 9998887744',
    address: '36,6 Аптека №318. г. Дмитров, ул. Профессиональная, д. 7',
    howToGet:
      'От Савёловского вокзала, доехать на электричке до станции "Дмитров" - время в пути 1 час 20 мин. От станции пройти пешком до остановки "Вокзал", сесть на автобус №30, 38, 56, 26, 53, 45, 54, 51, 40, 63, 55, 25 и доехать до остановки "Микрорайон Аверьянова". Перейти дорогу. Аптека расположена в ТЦ "Дмитровский"',
    metro: 'Алтуфьево',
    metroColor: 'C5005B',
    workTime: 'ПН-ВС с 09:00 до 22:00',
    phone: '+7(495)797-63-36',
    paymentMethod: 'картой, наличными',
    products: [
      {
        id: '1',
        name: 'ТераФлю Экстра от гриппа и простуды Порошок для приготовления раствора для приема внутрь лимон 10 шт',
        cost: '890 ₽',
        count: 1,
        image: NoPhoto,
        country: 'Швеция',
        manufacturer: 'Johnson & Johnson',
        expiration: 'Длительный срок годности',
      },
    ],
  },
];
