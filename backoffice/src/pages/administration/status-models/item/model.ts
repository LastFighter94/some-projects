export enum StatusMethod {
  delivery = 'DELIVERY',
  pickup = 'PICKUP'
}

export enum StatusPickUpType {
  BOOKING = 'BOOKING',
  SHIP_TO_STORE = 'SHIP_TO_STORE',
  SHIP_FROM_STORE = 'SHIP_FROM_STORE',
}

export const statusMethodOptions = [
  { label: 'Курьерская доставка', value: StatusMethod.delivery },
  { label: 'Самовывоз', value: StatusMethod.pickup },
];

export const statusTypeOptions = [
  { label: 'Доставка товара со склада магазина', value: StatusPickUpType.SHIP_FROM_STORE },
  { label: 'Бронирование', value: StatusPickUpType.BOOKING },
  { label: 'Доставка товара в магазин для самовывоза', value: StatusPickUpType.SHIP_TO_STORE },
];
