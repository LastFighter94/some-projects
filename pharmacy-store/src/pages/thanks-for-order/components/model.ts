import ProductImageTwo from '@/public/checkout/products/product-image-2.png';
import ProductImageThree from '@/public/checkout/products/product-image-3.png';
import ProductImageOne from '@/public/checkout/products/product-image-1.png';
import { MapMarker } from '@/shared/ui/map/model';
import { ISchedule } from '@/entities/stores/model';

export interface ThanksForOrderPharmacy {
  address: string;
  city: string;
  workTime: string;
  payment: string;
  mapMarker: MapMarker | null;
  subway: {
    name: string;
    color: string;
  };
  phone: string;
  schedule: ISchedule;
}

export interface Order {
  id: string;
  bonus?: number;
  available?: string;
  expiration: string;
  products: OrderProduct[];
  customer?: string;
  phone?: string;
}

export interface OrderProduct {
  id: string;
  name: string;
  count: number;
  price: number;
  image?: string;
  company?: string;
  expirationDate?: string;
  totalAmount: number;
  city?: string;
}

export interface OrderPharmacyInfo {
  name: string;
  workTime: string;
  phone: string;
  paymentType: string;
  city?: string;
  available?: string;
}

export const mapPharmacy: MapMarker = {
  id: '1',
  latitude: 55.752,
  longitude: 37.61,
};

export const orderPharmacy: OrderPharmacyInfo = {
  name: 'ГОРЗДРАВ Аптека №1650. г. Талдом, ул. Калязинская, д. 49',
  city: 'Талдом',
  available: 'через 15 минут',
  workTime: 'ПН-ВС с 09:00 до 21:00',
  phone: '+7(499)653-62-77',
  paymentType: 'картой, наличными',
};

export const orderedProducts: OrderProduct[] = [
  {
    id: '1',
    name: 'Бепантен крем 5% 100г',
    image: ProductImageTwo,
    count: 2,
    expirationDate: 'Длительный срок годности',
    price: 100,
    totalAmount: 200,
    company: 'Johnson & Johnson',
    city: 'Франиция',
  },
  {
    id: '2',
    name: 'Сиофор таблетки 850 мг 60 шт',
    image: ProductImageThree,
    count: 2,
    expirationDate: 'Oт 3 до 6 месяцев',
    price: 485,
    totalAmount: 800,
    company: 'Johnson & Johnson',
    city: 'Франиция',
  },
  {
    id: '3',
    name: 'Мертилене Форте капсулы 20 шт',
    image: ProductImageOne,
    count: 2,
    expirationDate: 'До 2 месяцев',
    price: 120,
    totalAmount: 240,
    company: 'Johnson & Johnson',
    city: 'Франиция',
  },
];

export const orders: Order[] = [
  {
    id: '№ 001-573649350',
    bonus: 2,
    available: 'Доступно через 15 минут',
    expiration: '5 дней',
    products: orderedProducts,
    customer: 'Арутюнян Саяд Ромаевич',
    phone: '+7 9015077218',
  },
];

export enum splitReasons {
  SPLIT_BY_MAX_PRODUCTS_PER_SHIPPING_GROUP = 'SPLIT_BY_MAX_PRODUCTS_PER_SHIPPING_GROUP',
}
