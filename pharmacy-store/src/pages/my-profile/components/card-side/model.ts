interface IBonus {
  count: number;
  discount?: number;
  onFire?: boolean;
  endDate?: string;
}

interface ImportantProduct {
  name: string;
  dateForChange: string;
  productId: string;
}

interface ICard {
  cardNumber: number;
  level: string;
  nextLevel: string;
  nextLevelColor: string;
  levelEndDate: string;
  remainsRub: string;
  rating: number;
  bonuses: IBonus[];
  importantItem: ImportantProduct;
}

export const myCard: ICard = {
  cardNumber: 3661627223165,
  level: 'white',
  nextLevel: 'green',
  levelEndDate: '20.08.2023',
  nextLevelColor: '#07b289',
  remainsRub: '15 001',
  rating: 1,
  bonuses: [
    {
      count: 150,
      discount: 150,
    },
    {
      count: 10,
      onFire: true,
      endDate: '22.04.2023',
    },
    {
      count: 20,
      onFire: true,
      endDate: '22.05.2023',
    },
    {
      count: 30,
      onFire: true,
      endDate: '26.05.2023',
    },
  ],
  importantItem: {
    name: 'Дона порошок для приготовления раствора для приема внутрь 1,5 г 20...',
    dateForChange: '23.03.2023',
    productId: '37041',
  },
};
