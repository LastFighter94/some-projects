export interface NavbarMenuItem {
  id: number;
  label: string;
  url: string;
}

export const navbarMenuItems = [
  { id: 0, label: 'Акции', url: '/actions/' },
  { id: 1, label: 'Водка', url: '/vodka/' },
  { id: 2, label: 'Шампанское', url: '/champagne-and-sparkling-wines/' },
  { id: 3, label: 'Вино', url: '/wine/' },
  { id: 4, label: 'Коньяк', url: '/cognac/' },
  { id: 5, label: 'Виски', url: '/wiskey/' },
  { id: 6, label: 'Ром', url: '/rom/' },
  { id: 7, label: 'Ликеры', url: '/liqueur/' },
  { id: 8, label: 'Джин', url: '/gin/' },
  { id: 9, label: 'Текила', url: '/tequila/' },
  { id: 10, label: 'Вермут', url: '/vermut/' },
  { id: 11, label: 'Абсент', url: '/absent/' },
  { id: 12, label: 'Кальвадос', url: '/cognac/calvados/' },
  { id: 13, label: 'Бальзамы', url: '/outlets-and-switches/' },
  { id: 14, label: 'Бренди', url: '/cognac/brendi/' },
  { id: 15, label: 'Ракия', url: '/vodka/raki/' },
];
