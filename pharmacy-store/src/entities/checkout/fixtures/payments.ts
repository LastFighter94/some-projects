import {
  InvoiceResponseDto,
  InvoiceStatus,
  Payments,
} from '@/entities/checkout';
import { IconName } from '@/shared/ui/icon';

export const paymentTypeCashAndCard: Payments = {
  paymentType: 'Наличными или картой',
  paymentTime: 'При получении',
  icon: IconName.BOX,
};

export const paymentTypeCard: Payments = {
  paymentType: 'Онлайн на сайте',
  paymentTime: 'Банковской картой',
  icon: IconName.BANK_CARD,
};

export const paymentTypeCash: Payments = {
  paymentType: 'Наличными',
  paymentTime: 'При получении',
  icon: IconName.BOX,
};

export const paymentTypeCardWhenDeliver: Payments = {
  paymentType: 'Банковской картой',
  paymentTime: 'При получении',
  icon: IconName.BANK_CARD,
};

export const invoice: InvoiceResponseDto = {
  createdAt: '25-04-2024T15:11:10Z',
  modifiedAt: '25-04-2024T15:11:10Z',
  invoiceId: '735fbe0f-5cc0-4367-bcfd-6eb5c6b9844e',
  paymentId: '2419a771-000f-5000-9000-1edaf29243f2',
  status: InvoiceStatus.WAIT,
  paymentSum: 34.55,
  currency: 'RUB',
  tokenPaymentMethod: '2dbba05c-000f-5000-9000-14ca79671cd4',
  isHold: true,
  cardTitle: 'Bank card *1234',
  cardMask: '409398XXXXXX0123',
  party: 'merchant',
  reason: 'canceled_by_merchant',
  rrn: '10000000000',
  cardType: 'MIR',
  description: 'Test text',
  legalEntity: 'ООО "Аптека-А.в.е"',
  paymentCreatedAt: '25-05-2024T15:11:10Z',
  paymentAt: '25-05-2024T17:11:10Z',
  confirmationUrl:
    'https://yoomoney.ru/checkout/payments/v2/contract?orderId=2419a771-000f-5000-9000-1edaf29243f2',
};
