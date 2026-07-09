export enum paymentMethods {
  card = 'Банковская карта',
}

export enum historyPaymentsStatuses {
  waiting = 'Ожидает оплаты',
  paid = 'Оплачен',
}

export interface IHistoryPayment {
  dateAndTime: string,
  paymentSum: string,
  status: historyPaymentsStatuses,
  paymentMethod: paymentMethods,
}

export interface IProduct {
  id: string;
  name: string;
  price: string;
  count: string;
  discount: string;
  sum: string;
}
export const products: IProduct[] = [
  {
    id: '1',
    name: 'Вольтарен Эмульгель Гель для наружного применения 1 %',
    price: '541 ₽',
    count: '1 шт.',
    discount: '0%',
    sum: '541 ₽',
  },
  {
    id: '2',
    name: 'Ринофлуимуцил Спрей назальный 10 мл',
    price: '443 ₽',
    count: '2 шт.',
    discount: '15%',
    sum: '886 ₽',
  },
];
