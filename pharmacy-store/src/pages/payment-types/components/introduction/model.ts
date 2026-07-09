interface PaymentTypesBlocks {
  id: string;
  name: string;
  part: string;
}

export const paymentTypesBlocks: PaymentTypesBlocks[] = [
  {
    id: '1',
    name: 'Оплата онлайн банковской картой',
    part: '#part1',
  },
  {
    id: '2',
    name: 'Оплата онлайн SberPay',
    part: '#part2',
  },
  {
    id: '3',
    name: 'Оплата наличными',
    part: '#part3',
  },
  {
    id: '4',
    name: 'Оплата через Систему Быстрых Платежей (по QR коду)',
    part: '#part4',
  },
  {
    id: '5',
    name: 'Оплата банковской картой',
    part: '#part5',
  },
];
