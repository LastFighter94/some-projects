export enum sortOptionsRusDict {
  popularity = 'По популярности',
  descPrice = 'Сначала дешевые',
  ascPrice = 'Сначала дорогие',
  new = 'По новизне',
  descDiscount = 'По убыванию скидки',
}

export const adPlacementsKeys = {
  greatDeals: 'Выгодные предложения',
  uniquePositions: 'Уникальные позиции',
  bestSellers: 'Бестселлеры',
  wineStreetRecommendations: 'Wine Street рекомендует',
  whiteWinesForFish: 'Белые вина к рыбе',
  premium: 'Premium',
  canBeLiked: 'Вам может понравиться',
  previousWatched: 'Вы недавно смотрели',
};

export type sortVal = {
  sort: string;
  desc?: boolean;
};

export const sortCategoryValuesToSend: Record<sortOptionsRusDict, sortVal> = {
  [sortOptionsRusDict.popularity]: {
    sort: 'POPULARITY',
  },
  [sortOptionsRusDict.descPrice]: {
    sort: 'PRICE',
    desc: false,
  },
  [sortOptionsRusDict.ascPrice]: {
    sort: 'PRICE',
    desc: true,
  },
  [sortOptionsRusDict.new]: {
    sort: 'NEW',
  },
  [sortOptionsRusDict.descDiscount]: {
    sort: 'DISCOUNT',
  },
};

export const sortCategoryOptions = Object.entries(sortCategoryValuesToSend).map(
  ([label]) => ({
    label,
    value: label, // ← берем строку из объекта
  }),
);

export const categoryOptions = [
  {
    label: 'Все разделы',
    value: 'Все разделы',
  },
  { label: 'Вино', value: 'Вино' },
  {
    label: 'Шампанское и игристое',
    value: 'Шампанское и игристое',
  },
  {
    label: 'Крепкий алкоголь',
    value: 'Крепкий алкоголь',
  },
  {
    label: 'Слабоалкогольные напитки',
    value: 'Слабоалкогольные напитки',
  },
  {
    label: 'Безалкогольные напитки',
    value: 'Безалкогольные напитки',
  },
  { label: 'Продукты', value: '1' },
  { label: 'Посуда', value: 'Посуда' },
  {
    label: 'Табачная продукция',
    value: 'Табачная продукция',
  },
  { label: 'Акции', value: 'Акции' },
];
