import { FormSelectOption } from '@/components/form/select/model';
import { PaymentGateDtoAuthenticationTypeEnum } from '@/api/generated/payment';

export const authenticationTypes: FormSelectOption[] = [
  {
    label: PaymentGateDtoAuthenticationTypeEnum.ApiKey,
    value: PaymentGateDtoAuthenticationTypeEnum.ApiKey,
  },
];

export const holdOptions: FormSelectOption[] = [
  {
    label: 'Да',
    value: true,
  },
  {
    label: 'Нет',
    value: false,
  },
];
