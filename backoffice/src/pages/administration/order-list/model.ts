import { OrderSearchRequestFiltersPaymentStatusEnum, StatusDtoCodeEnum } from '@/api/generated/oms';

interface OrderStatus {
  label: string,
  value: StatusDtoCodeEnum,
  textColor: string,
  bgColor: string,
  icon: string,
  fontColor?: string
  backgroundColor?: string
}

type KeyOrderStatus = (typeof StatusDtoCodeEnum[keyof typeof StatusDtoCodeEnum]);

export const orderStatuses: {
  [key in KeyOrderStatus]: OrderStatus
} = {
  [StatusDtoCodeEnum.Completed]: {
    label: 'Выполнен',
    value: StatusDtoCodeEnum.Completed,
    textColor: '--color-secondary-green',
    bgColor: '--color-secondary-green-1',
    icon: 'thumb-up',
  },
  [StatusDtoCodeEnum.Canceled]: {
    label: 'Отменён',
    value: StatusDtoCodeEnum.Canceled,
    textColor: '--color-secondary-red',
    bgColor: '--color-secondary-red-1',
    icon: 'exclamation-circle',
  },
  // [StatusDtoCodeEnum.AuctionPartners]: {
  //   label: 'Ожидает партнёра',
  //   value: StatusDtoCodeEnum.Completed,
  //   textColor: '--color-secondary-purple',
  //   bgColor: '--color-secondary-purple-1',
  //   icon: 'history',
  // },
  [StatusDtoCodeEnum.CheckedValid]: {
    label: 'Требует уточнения',
    value: StatusDtoCodeEnum.Completed,
    textColor: '--color-accent-yellow',
    bgColor: '--color-secondary-yellow-2',
    icon: 'question-mark-circle',
  },
  [StatusDtoCodeEnum.Delivering]: {
    label: 'В пути',
    value: StatusDtoCodeEnum.Delivering,
    textColor: '--color-tertiary-pressed',
    bgColor: '--color-disabled',
    icon: 'truck',
  },
  [StatusDtoCodeEnum.NeedConfirmed]: {
    label: 'Ожидает решения',
    value: StatusDtoCodeEnum.NeedConfirmed,
    textColor: '--color-secondary-purple',
    bgColor: '--color-secondary-purple-1',
    icon: 'history',
  },
  [StatusDtoCodeEnum.Confirmed]: {
    label: 'Подтвержденный',
    value: StatusDtoCodeEnum.Confirmed,
    textColor: '--color-secondary-green',
    bgColor: '--color-secondary-green-1',
    icon: 'check-circle',
  },
  [StatusDtoCodeEnum.Ready]: {
    label: 'Собран',
    value: StatusDtoCodeEnum.Ready,
    textColor: '--color-secondary-green',
    bgColor: '--color-secondary-green-1',
    icon: 'check-circle',
  },
  [StatusDtoCodeEnum.Reserved]: {
    label: 'Бронирование',
    value: StatusDtoCodeEnum.Reserved,
    textColor: '--color-tertiary-pressed',
    bgColor: '--color-disabled',
    icon: 'lock-closed',
  },
  [StatusDtoCodeEnum.WaitingReservation]: {
    label: 'Ожидает подтверждения',
    value: StatusDtoCodeEnum.WaitingReservation,
    textColor: '--color-accent-yellow',
    bgColor: '--color-secondary-yellow-2',
    icon: 'clock',
  },
  [StatusDtoCodeEnum.DroppedOff]: {
    label: 'Доставлен',
    value: StatusDtoCodeEnum.DroppedOff,
    textColor: '--color-secondary-green',
    bgColor: '--color-secondary-green-1',
    icon: 'check-circle',
  },
  [StatusDtoCodeEnum.Recalculated]: {
    label: 'Пересчитан',
    value: StatusDtoCodeEnum.Recalculated,
    textColor: '--color-accent-yellow',
    bgColor: '--color-secondary-yellow-2',
    icon: 'clock',
  },
};

export const paymentStatuses = [
  {
    value: OrderSearchRequestFiltersPaymentStatusEnum.Cancel,
    label: 'Отмена',
  },
  {
    value: OrderSearchRequestFiltersPaymentStatusEnum.Completed,
    label: 'Подтверждён',
  },
  {
    value: OrderSearchRequestFiltersPaymentStatusEnum.Error,
    label: 'Ошибка',
  },
  {
    value: OrderSearchRequestFiltersPaymentStatusEnum.Hold,
    label: 'Холдирование',
  },
  {
    value: OrderSearchRequestFiltersPaymentStatusEnum.New,
    label: 'Новый',
  },
  {
    value: OrderSearchRequestFiltersPaymentStatusEnum.Wait,
    label: 'Ожидает',
  },
];
