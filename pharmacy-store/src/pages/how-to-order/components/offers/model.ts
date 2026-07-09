import { IconName } from '@/shared/ui/icon';

export interface OfferItem {
  id: string;
  image: IconName;
  title: string;
  description: string;
}

export const howToOrderOffers: OfferItem[] = [
  {
    id: '1',
    image: IconName.RUBLE_WITH_BACKGROUND,
    title: 'Выгодно',
    description:
      'По-настоящему доступные цены: многие товары дешевле, чем в оффлайн-аптеках.',
  },
  {
    id: '2',
    image: IconName.PERCENT_WITH_BACKGROUND,
    title: 'Заманчиво',
    description:
      'Уникальные скидки, акции и спецпредложения, из которых всегда есть что выбрать.',
  },
  {
    id: '3',
    image: IconName.BASKET_WITH_BACKGROUND,
    title: 'Ассортимент',
    description: 'Более 15 000 товаров для красоты и здоровья.',
  },
  {
    id: '4',
    image: IconName.MEDICINE_WITH_BACKGROUND,
    title: 'Редкие препараты',
    description:
      'На сайте можно найти то, чего нет в аптеках или сделать заказ по телефону +7 495 797-63-36.',
  },
  {
    id: '5',
    image: IconName.EXCLAMATION_MARK,
    title: 'Новинки',
    description:
      'Всегда есть что-то новенькое и интересное из мира красоты и здоровья.',
  },
  {
    id: '6',
    image: IconName.MARKER_WITH_BACKGROUND,
    title: 'Аптека рядом',
    description: 'Заказ можно забрать в любой удобной аптеке через 15 минут',
  },
  {
    id: '7',
    image: IconName.WALLET_WITH_BACKGROUND,
    title: 'Выбор оплаты',
    description:
      'Оплачивайте интернет-заказ в аптеке любым удобным способом – картой или наличными.',
  },
  {
    id: '8',
    image: IconName.SEARCH_WITH_BACKGROUND,
    title: 'Удобный поиск',
    description:
      'Найдите именно то, что нужно вам — используйте категории и удобные фильтры.',
  },
  {
    id: '9',
    image: IconName.CLOCK_WITH_BACKGROUND,
    title: 'Быстрая доставка',
    description: 'Доставляем на дом и в офис круглосуточно и без выходных.',
  },
  {
    id: '10',
    image: IconName.AROUND_CLOCK,
    title: 'Сервис 24/7',
    description:
      'Заказы принимаются на сайте и в call-центре 24 часа в сутки, доставка осуществляется 7 дней в неделю',
  },
];

export const howToOrderOffersGz: OfferItem[] = [
  {
    id: '1',
    image: IconName.BONUS_ORANGE,
    title: 'Выгодно',
    description:
      'Доступные цены и бонусы по карте лояльности. Просто следите за акциями.',
  },
  {
    id: '2',
    image: IconName.MARKER_ORANGE,
    title: 'Близко',
    description:
      'Выбор удобной аптеки рядом с домом. Забирайте там, где Вам ближе.',
  },
  {
    id: '3',
    image: IconName.AROUND_CLOCK_ORANGE,
    title: 'Сервис 24/7',
    description:
      'Заказы принимаются на сайте и в call-центре 24 часа в сутки, доставка — 7 дней в неделю.',
  },
  {
    id: '4',
    image: IconName.DELIVERY_ORANGE,
    title: 'Быстрая доставка',
    description:
      'Заказы, оформленные до 20:00 будут доставлены в аптеку на следующий день.',
  },
  {
    id: '5',
    image: IconName.WALLET_ORANGE,
    title: 'Выбор оплаты',
    description:
      'Оплачивайте интернет-заказ в аптеке любым способом — картой, наличными и бонусами.',
  },
  {
    id: '6',
    image: IconName.WOW_ORANGE,
    title: 'Новинки',
    description:
      'Всегда есть что-то новенькое и интересное из мира красоты и здоровья.',
  },
];
