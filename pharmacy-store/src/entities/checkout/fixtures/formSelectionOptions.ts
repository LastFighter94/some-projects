import { FormSelectOption } from '@/shared/ui/form/select';

export interface CheckoutDeliverOptions {
  deliverDateOptions: FormSelectOption[];
  deliverTimeOptions: FormSelectOption[];
}

export const deliverOptions: CheckoutDeliverOptions = {
  deliverDateOptions: [
    {
      label: 'Сегодня, 18 декабря',
      value: 'Сегодня, 18 декабря',
    },
    {
      label: 'Завтра, 19 декобря',
      value: 'Завтра, 19 декобря',
    },
    {
      label: 'пт. 20 декабря',
      value: 'пт. 20 декабря',
    },
    {
      label: 'сб. 21 декабря',
      value: 'сб. 21 декабря',
    },
  ],
  deliverTimeOptions: [
    {
      label: 'c 14:00 до 15:00',
      value: 'c 14:00 до 15:00',
    },
    {
      label: 'c 15:00 до 16:00',
      value: 'c 15:00 до 16:00',
    },
    {
      label: 'c 16:00 до 17:00',
      value: 'c 16:00 до 17:00',
    },
    {
      label: 'c 17:00 до 18:00',
      value: 'c 17:00 до 18:00',
    },
  ],
};
