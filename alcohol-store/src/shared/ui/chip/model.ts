export enum ChipStatuses {
  AWAITING_IN_STORE = 'Ожидает в магазине',
  CHECKED_VALID = 'Ожидает оплаты',
  CREATED = 'Оформлен',
  DELIVERY_TO_STORE = 'Доставка в магазин',
  HANDED_TO_COURIER = 'Передан курьеру',
  ASSEMBLING = 'В сборке',
  CANCELED = 'Отменён',
  COMPLETED = 'Получен',
}

export enum ChipTypes {
  AWAITING_IN_STORE = 'awaiting-in-store',
  CHECKED_VALID = 'awaiting-payment',
  CREATED = 'created',
  DELIVERY_TO_STORE = 'delivery-to-store',
  HANDED_TO_COURIER = 'handed-to-courier',
  ASSEMBLING = 'assembling',
  CANCELED = 'cancelled',
  COMPLETED = 'received',
}
