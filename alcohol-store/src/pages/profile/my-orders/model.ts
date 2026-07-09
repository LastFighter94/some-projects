import { ChipTypes, ChipStatuses } from '~/shared/ui/chip';
import { OrderStatusCode } from '~/entities/orders/model/server-model.ts';

export interface IMyOrdersProducts {
  id: number;
  imageUrl: string;
}

export interface IMyOrders {
  id: number;
  date: string;
  address: string;
  orderId: string;
  price: number;
  count: number;
  dateFrom: string;
  typeChip: ChipTypes;
  statusChip: ChipStatuses;
  products?: IMyOrdersProducts[];
  legalEntity: boolean;
}

export enum orderTypes {
  all = 'Показать все',
  opened = 'В работе',
  finished = 'Выполненные',
  canceled = 'Отменённые',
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
