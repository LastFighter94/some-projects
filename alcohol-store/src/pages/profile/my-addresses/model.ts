export interface IMyAddressesInfo {
  id: number;
  name: string;
  address: string;
}

export enum PAYMENT_METHODS {
  CARD = 'cardpayment',
  CASH = 'cashpayment',
}

export enum PAYMENT_METHODS_TEXT {
  CARD = 'Картой',
  CASH = 'Наличными',
}

export const myAddressesInfo: IMyAddressesInfo[] = [
  {
    id: 0,
    name: 'Красное&Белое',
    address: 'г. Москва, ш. Энтузиастов, 11А, Фанагория',
  },
  {
    id: 1,
    name: 'Ароматный мир',
    address: 'г. Москва, ул. Тверская, д. 6, строение 1, 3 этаж',
  },
  {
    id: 2,
    name: 'Виноград',
    address:
      'г. Москва, ш. Варшавское, д. 95, лит. Б, ТЦ "Варшавка Sky", павильон 12',
  },
  {
    id: 3,
    name: 'Доставка курьером',
    address: 'г. Москва, ул. Вавилонова, 144, подъезд 2, кв. 10, 1 этаж',
  },
];

export enum SelectMobileModeTypes {
  STORE = 'store',
  COURIER_DELIVERY = 'courier-delivery',
}
