import wineWhite from '~/assets/images/grid-catalog/wine-white.png';
import wineRed from '~/assets/images/grid-catalog/wine-red.png';
import wineSparking from '~/assets/images/grid-catalog/wine-sparking.png';
import whiskey from '~/assets/images/grid-catalog/wiskey.png';
import cognacImg from '~/assets/images/grid-catalog/cognac.png';
import vodka from '~/assets/images/grid-catalog/vodka.png';
import rom from '~/assets/images/grid-catalog/rom.png';
import gin from '~/assets/images/grid-catalog/gin.png';

interface IAssortmentItemsData {
  name: string;
  href: string;
  backgroundImage: string;
}

export const assortmentItemsData: IAssortmentItemsData[] = [
  {
    name: 'Белое вино',
    href: '#',
    backgroundImage: wineWhite,
  },
  {
    name: 'Красное вино',
    href: '#',
    backgroundImage: wineRed,
  },
  {
    name: 'Розовое вино',
    href: '#',
    backgroundImage: rom,
  },
  {
    name: 'Шампанское и игристое',
    href: '#',
    backgroundImage: wineSparking,
  },
  {
    name: 'Водка',
    href: '#',
    backgroundImage: vodka,
  },
  {
    name: 'Коньяк',
    href: '#',
    backgroundImage: cognacImg,
  },
  {
    name: 'Виски',
    href: '#',
    backgroundImage: whiskey,
  },
  {
    name: 'Крепкие напитки',
    href: '#',
    backgroundImage: gin,
  },
];
