export interface OrderInstructions {
  id: number;
  count: number;
  text: string;
}

export const homeOrderInstructionsMockData: OrderInstructions[] = [
  {
    id: 0,
    count: 1,
    text: 'Воспользуйтесь поиском товара или каталогом',
  },
  {
    id: 1,
    count: 2,
    text: 'Добавьте товар в корзину',
  },
  {
    id: 2,
    count: 3,
    text: 'Выберите удобный способ получения',
  },
  {
    id: 3,
    count: 4,
    text: 'Дождитесь уведомления о готовности заказа',
  },
  {
    id: 4,
    count: 5,
    text: 'Получите заказ и будьте здоровы!',
  },
];
