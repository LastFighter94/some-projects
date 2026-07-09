import { OrderStatusCode } from '@/entities/orders/model';

export enum orderTypes {
  all = 'Все',
  opened = 'Открытые',
  finished = 'Завершенные',
  canceled = 'Отмена клиентом',
}

export const orderTypesOptions = [
  {
    label: orderTypes.all,
    value: orderTypes.all,
    include: [
      OrderStatusCode.CHECKED_VALID,
      OrderStatusCode.WAITING_RESERVATION,
      // OrderStatusCode.AUCTION_PARTNERS,
      OrderStatusCode.CANCELED,
      OrderStatusCode.RESERVED,
      OrderStatusCode.READY,
      OrderStatusCode.COMPLETED,
      OrderStatusCode.NEED_CONFIRMED,
      OrderStatusCode.DELIVERING,
    ],
  },
  {
    label: orderTypes.opened,
    value: orderTypes.opened,
    include: [
      OrderStatusCode.CHECKED_VALID,
      OrderStatusCode.WAITING_RESERVATION,
      // OrderStatusCode.AUCTION_PARTNERS,
      OrderStatusCode.RESERVED,
      OrderStatusCode.READY,
      // OrderStatusCode.COMPLETED,
      OrderStatusCode.NEED_CONFIRMED,
      OrderStatusCode.DELIVERING,
    ],
  },
  {
    label: orderTypes.finished,
    value: orderTypes.finished,
    include: [OrderStatusCode.COMPLETED],
  },
  {
    label: orderTypes.canceled,
    value: orderTypes.canceled,
    include: [OrderStatusCode.CANCELED],
  },
];

export const shortMonths = [
  'янв.',
  'фев.',
  'март.',
  'апр.',
  'май',
  'июнь',
  'июль',
  'август',
  'сент.',
  'окт.',
  'нояб.',
  'дек.',
];
