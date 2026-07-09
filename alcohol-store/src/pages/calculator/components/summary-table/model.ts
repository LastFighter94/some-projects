interface ITableData {
  name: string;
  bottles: string;
  volume: string;
  budget: string;
  disabled?: boolean;
}

export const tableData: ITableData[] = [
  {
    name: 'Крепкие напитки',
    bottles: '9 шт',
    volume: '4,5 л',
    budget: 'от 8 000 ₽',
    disabled: false,
  },
  {
    name: 'Водка',
    bottles: '7 шт',
    volume: '2 л',
    budget: 'от 4 000 ₽',
    disabled: true,
  },
  {
    name: 'Текила',
    bottles: '2 шт',
    volume: '2,5 л',
    budget: 'от 4 000 ₽',
    disabled: true,
  },
  {
    name: 'Игристое вино',
    bottles: '8 шт',
    volume: '5 л',
    budget: 'от 10 000 ₽',
    disabled: false,
  },
  {
    name: 'Шампанское',
    bottles: '8 шт',
    volume: '5 л',
    budget: 'от 10 000 ₽',
    disabled: true,
  },
  {
    name: 'Безалкогольные напитки',
    bottles: '2 шт',
    volume: '5 л',
    budget: 'от 60 ₽',
    disabled: false,
  },
  {
    name: 'Сок',
    bottles: '2 шт',
    volume: '5 л',
    budget: 'от 60 ₽',
    disabled: true,
  },
  {
    name: 'Итого',
    bottles: '19 шт',
    volume: '30 л',
    budget: 'от 30 000 ₽',
    disabled: false,
  },
];
