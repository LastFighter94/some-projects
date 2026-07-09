export const changeTypesText = {
  switchDelivery: 'При выборе доставки состав корзины может измениться',
  switchPickup:
    'При выборе самовывоза из аптеки состав корзины может измениться',
  switchPharmacy:
    'При смене аптеки для самовывоза состав корзины может измениться',
  switchAddress:
    'При изменении адреса доставки состав корзины может измениться',
} as const;

export type ChangeTypeKeys = keyof typeof changeTypesText;
