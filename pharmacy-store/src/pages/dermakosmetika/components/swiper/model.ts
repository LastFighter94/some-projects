import { RouteLocationRaw } from 'vue-router';
import Avene from '@/public/dermakosmetika/slider/manufactures/avene.webp';
import Aderma from '@/public/dermakosmetika/slider/manufactures/aderma.webp';
import Vichy from '@/public/dermakosmetika/slider/manufactures/vichy.webp';
import Roche from '@/public/dermakosmetika/slider/manufactures/roche.webp';
import Bioderma from '@/public/dermakosmetika/slider/manufactures/bioderma.webp';
import Esthederm from '@/public/dermakosmetika/slider/manufactures/esthederm.webp';
import Eucerin from '@/public/dermakosmetika/slider/manufactures/eucerin.png';
import Ducray from '@/public/dermakosmetika/slider/manufactures/ducray.webp';
import Klorane from '@/public/dermakosmetika/slider/manufactures/klorane.webp';
import Cerave from '@/public/dermakosmetika/slider/manufactures/cerave.webp';
import Diaderm from '@/public/dermakosmetika/slider/manufactures/diaderm.png';
import Atopic from '@/public/dermakosmetika/slider/manufactures/atopic.png';
import Sun from '@/public/dermakosmetika/slider/catalog/sun.webp';
import Face from '@/public/dermakosmetika/slider/catalog/face.webp';
import Body from '@/public/dermakosmetika/slider/catalog/body.webp';
import Hair from '@/public/dermakosmetika/slider/catalog/hair.webp';
import Men from '@/public/dermakosmetika/slider/catalog/men.webp';
import Childs from '@/public/dermakosmetika/slider/catalog/childs.webp';
import Sundef from '@/public/dermakosmetika/slider/tasks/sun-def.png';
import Clear from '@/public/dermakosmetika/slider/tasks/clear.png';
import Humidification from '@/public/dermakosmetika/slider/tasks/humidification.png';
import Age from '@/public/dermakosmetika/slider/tasks/age.png';
import Skin from '@/public/dermakosmetika/slider/tasks/skin.png';
import Atopy from '@/public/dermakosmetika/slider/tasks/atopy.png';
import Allergy from '@/public/dermakosmetika/slider/tasks/allergy.png';
import Dandruff from '@/public/dermakosmetika/slider/tasks/dandruff.png';

import { routerPath } from '@/router';

export enum DermakosmetikaSliderViews {
  MANUFACTURES = 'manufactures',
  CATALOG = 'catalog',
  TASKS = 'tasks',
  SECOND_TASKS = 'second-tasks',
}

export interface ISwiperItem {
  image: string;
  link: RouteLocationRaw;
  title?: string;
}

export const sliderItems = () => {
  const manufactures: ISwiperItem[] = [
    {
      image: Diaderm,
      link: routerPath.search({ text: 'диадерм' }),
    },
    {
      image: Atopic,
      link: routerPath.search({ text: 'атопик' }),
    },
    {
      image: Vichy,
      link: routerPath.vichy(),
    },
    {
      image: Roche,
      link: routerPath.laRochePosay(),
    },
    {
      image: Bioderma,
      link: routerPath.ospId('bioderma'),
    },
    {
      image: Eucerin,
      link: routerPath.eucerin(),
    },
    {
      image: Avene,
      link: routerPath.ospId('aven'),
    },
    {
      image: Ducray,
      link: routerPath.ospId('djukre'),
    },
    {
      image: Klorane,
      link: routerPath.ospId('kloran'),
    },
    {
      image: Aderma,
      link: routerPath.ospId('aderma'),
    },
    {
      image: Cerave,
      link: routerPath.ospId('cerave'),
    },
    {
      image: Esthederm,
      link: routerPath.ospId('institut-esthederm'),
    },
  ];

  const catalog: ISwiperItem[] = [
    {
      image: Sun,
      link: routerPath.categoryId({ id: 'dermazashhita-ot-solnca' }),
      title: 'Солнце',
    },
    {
      image: Face,
      link: routerPath.categoryId({ id: 'dermaykhod-za-licom' }),
      title: 'Уход за лицом',
    },
    {
      image: Body,
      link: routerPath.categoryId({ id: 'dermaykhod-za-telom' }),
      title: 'Уход за телом',
    },
    {
      image: Hair,
      link: routerPath.categoryId({ id: 'dermaykhod-za-volosami' }),
      title: 'Уход за волосами',
    },
    {
      image: Men,
      link: routerPath.categoryId({ id: 'muzhchinam' }),
      title: 'Мужчинам',
    },
    {
      image: Childs,
      link: routerPath.categoryId({ id: 'detjam' }),
      title: 'Детям',
    },
  ];

  const tasks: ISwiperItem[] = [
    {
      image: Age,
      link: routerPath.categoryId({
        id: 'dermaykhod-za-licomantivozrastnoj-ukhod',
      }),
    },
    {
      image: Clear,
      link: routerPath.categoryId({ id: 'dermaykhod-za-licomochishhenie' }),
    },
    {
      image: Humidification,
      link: routerPath.categoryId({
        id: 'dermaykhod-za-licomuvlazhnenie-i-pitanie',
      }),
    },
    {
      image: Sundef,
      link: routerPath.categoryId({ id: 'dermazashhita-ot-solnca' }),
    },
  ];

  const secondTasks: ISwiperItem[] = [
    {
      image: Skin,
      link: routerPath.categoryId({
        id: 'dermaykhod-za-licomproblemnaja-kozha',
      }),
    },
    {
      image: Atopy,
      link: routerPath.categoryId({ id: 'dermanaznachenieatopija' }),
    },
    {
      image: Allergy,
      link: routerPath.categoryId({
        id: 'dermanaznachenieallergija-i-pokrasnenie',
      }),
    },
    {
      image: Dandruff,
      link: routerPath.categoryId({ id: 'dermaykhod-za-volosami' }),
    },
  ];

  return {
    [DermakosmetikaSliderViews.MANUFACTURES]: manufactures,
    [DermakosmetikaSliderViews.CATALOG]: catalog,
    [DermakosmetikaSliderViews.TASKS]: tasks,
    [DermakosmetikaSliderViews.SECOND_TASKS]: secondTasks,
  };
};
