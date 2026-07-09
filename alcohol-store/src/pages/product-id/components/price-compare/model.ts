import RedWhite from '~/assets/images/product/price-compare/red-white.png';
import Vinlab from '~/assets/images/product/price-compare/vinlab.png';
import Winestyle from '~/assets/images/product/price-compare/winestyle.png';
import KupimVamVino from '~/assets/images/product/price-compare/kupim-vam-vino.png';

export interface IPriceListData {
  id: number;
  image: string;
  text: string;
  price: string;
}

export const priceList: IPriceListData[] = [
  { id: 0, image: RedWhite, text: 'Красное Белое', price: '5 220' },
  { id: 1, image: Vinlab, text: 'ВинЛаб', price: '4 980' },
  { id: 2, image: Winestyle, text: 'Winestyle', price: '5 150' },
  { id: 3, image: KupimVamVino, text: 'KupimVamVino', price: '5 920' },
];
