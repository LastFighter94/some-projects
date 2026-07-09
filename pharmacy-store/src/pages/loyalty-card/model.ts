import { IconName } from '@/shared/ui/icon';

export enum Levels {
  WHITE = 'White',
  GREEN = 'Green',
  BLUE = 'Blue',
  BLACK = 'Black',
}

export const LevelsGz = {
  standart: 'Стандартный',
  gold: 'Золотой',
};

export interface ILevel {
  name: Levels;
}

export const levels: ILevel[] = [
  {
    name: Levels.WHITE,
  },
  {
    name: Levels.GREEN,
  },
  {
    name: Levels.BLUE,
  },
  {
    name: Levels.BLACK,
  },
];

export const levelsGz = [];

export interface ICard {
  name: Levels;
  icon: IconName;
  bonuses: {
    name: string;
    value: string;
  }[];
}

export const cards: ICard[] = [
  {
    name: Levels.WHITE,
    icon: IconName.WHITE_CARD_LOGO,
    bonuses: [
      {
        name: 'Бонусы за все',
        value: '3%',
      },
      {
        name: 'Бонусы ко дню рождения',
        value: '100',
      },
      {
        name: 'Скидка по карте',
        value: 'до 50%',
      },
    ],
  },
  {
    name: Levels.GREEN,
    icon: IconName.GREEN_CARD_LOGO,
    bonuses: [
      {
        name: 'Бонусы за все',
        value: '3%',
      },
      {
        name: 'Бонусы ко дню рождения',
        value: '200',
      },
      {
        name: 'Скидка по карте',
        value: 'до 50%',
      },
      {
        name: 'Бонусы на важный товар',
        value: '20%',
      },
      {
        name: 'Бесплатные сервисы',
        value: 'Доставка',
      },
    ],
  },
  {
    name: Levels.BLUE,
    icon: IconName.BLUE_CARD_LOGO,
    bonuses: [
      {
        name: 'Бонусы за все',
        value: '3%',
      },
      {
        name: 'Бонусы ко дню рождения',
        value: '500',
      },
      {
        name: 'Скидка по карте',
        value: 'до 50%',
      },
      {
        name: 'Бонусы на важный товар',
        value: '20%',
      },
      {
        name: 'Бонусы за витамины и косметику',
        value: '10%',
      },
      {
        name: 'Бесплатные сервисы',
        value: 'Доставка, упаковка',
      },
    ],
  },
  {
    name: Levels.BLACK,
    icon: IconName.BLACK_CARD_LOGO,
    bonuses: [
      {
        name: 'Бонусы за все',
        value: '3%',
      },
      {
        name: 'Бонусы ко дню рождения',
        value: '1000',
      },
      {
        name: 'Скидка по карте',
        value: 'до 50%',
      },
      {
        name: 'Бонусы на важный товар',
        value: '30%',
      },
      {
        name: 'Бонусы за витамины и косметику',
        value: '10%',
      },
      {
        name: 'Бесплатные сервисы',
        value: 'Доставка, упаковка товара, консультация фармацевта по телефону',
      },
    ],
  },
];

export const bonusDeclensions = ['бонус', 'бонуса', 'бонусов'];
export const rubDeclensions = ['рубль', 'рубля', 'рублей'];
