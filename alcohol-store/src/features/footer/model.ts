export interface IFooterDataLinks {
  text: string;
  link: string;
}

export interface IFooterData {
  title: string;
  links: IFooterDataLinks[];
}

export const footerData: IFooterData[] = [
  {
    title: 'Популярные разделы',
    links: [
      { text: 'Водка', link: '/vodka/' },
      { text: 'Шампанское', link: '/champagne-and-sparkling-wines/' },
      { text: 'Вино', link: '/wine/' },
      { text: 'Коньяк', link: '/cognac/' },
      { text: 'Виски', link: '/wiskey/' },
      { text: 'Ром', link: '/rom/' },
      { text: 'Ликеры', link: '/liqueur/' },
      { text: 'Джин', link: '/gin/' },
      { text: 'Текила', link: '/tequila/' },
      { text: 'Вермут', link: '/vermut/' },
      { text: 'Абсент', link: '/absent/' },
      { text: 'Кальвадос', link: '/cognac/calvados/' },
      { text: 'Бальзамы', link: '/outlets-and-switches/' },
      { text: 'Бренди', link: '/cognac/brendi/' },
      { text: 'Ракия', link: '/vodka/raki/' },
    ],
  },
  {
    title: 'Алкоголь на мероприятия',
    links: [
      {
        text: 'Алкоголь на Свадьбу',
        link: '/about/alcohol-for-holidays/alcohol-for-wedding/',
      },
      {
        text: 'Алкоголь на День рождения',
        link: '/about/alcohol-for-holidays/ubiley/',
      },
      {
        text: 'Алкоголь на Новый год',
        link: '/about/alcohol-for-holidays/new-year/',
      },
      {
        text: 'Алкоголь на Корпоратив',
        link: '/about/alcohol-for-holidays/corporate/',
      },
    ],
  },
  {
    title: 'О компании',
    links: [
      { text: 'О нас', link: '/about/' },
      { text: 'Контакты', link: '/contacts/' },
      { text: 'Новости', link: '/about/news/' },
      { text: 'Блог', link: '/article/' },
    ],
  },
  {
    title: 'Покупателям',
    links: [
      { text: 'Адреса магазинов', link: '/shop/' },
      { text: 'Калькулятор алкоголя', link: '/calculator/' },
      { text: 'Вопросы и ответы', link: '/faq/' },
    ],
  },
  {
    title: 'Для бизнеса',
    links: [
      { text: 'Корпоративным клиентам', link: '/corporate/' },
      { text: 'Партнерам', link: '/partners/' },
    ],
  },
];
