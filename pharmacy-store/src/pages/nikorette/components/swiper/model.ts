import { RouteLocationRaw } from 'vue-router';
import { routerPath } from '@/router';
import Spray from '@/public/nikorette/products/spray.jpg';
import Gum from '@/public/nikorette/products/gum.jpg';
import Pills from '@/public/nikorette/products/pills.jpg';
import Bandage from '@/public/nikorette/products/bandage.png';
import GraduallyMore20 from '@/public/nikorette/reasons/gradually-more-20.jpg';
import GraduallyLess20 from '@/public/nikorette/reasons/gradually-less-20.jpg';
import ImmediatelyMore20 from '@/public/nikorette/reasons/immediately-more-20.jpg';
import ImmediatelyLess20 from '@/public/nikorette/reasons/immediately-less-20.jpg';
import Sticks from '@/public/nikorette/reasons/sticks.jpg';
import Studied from '@/public/nikorette/descriptions/studied.jpg';
import List from '@/public/nikorette/descriptions/list.jpg';
import Stability from '@/public/nikorette/descriptions/stability.jpg';
import Easement from '@/public/nikorette/descriptions/easement.jpg';
import Puff from '@/public/nikorette/second-descriptions/puff.png';
import Dose from '@/public/nikorette/second-descriptions/dose.png';
import Habit from '@/public/nikorette/second-descriptions/habit.png';
import Cancel from '@/public/nikorette/second-descriptions/cancel.png';

export enum NikoretteSliderViews {
  PRODUCTS = 'products',
  REASONS = 'reasons',
  DESCRIPTIONS = 'descriptions',
  SECOND_DESCRIPTIONS = 'second-descriptions',
}

export interface ISwiperItem {
  image: string;
  link: RouteLocationRaw;
}

export const sliderItems = () => {
  const products: ISwiperItem[] = [
    {
      image: Spray,
      link: routerPath.ospId('nikorette-sprej'),
    },
    {
      image: Gum,
      link: routerPath.ospId('zhevatelnaja-rezinka-nikorette'),
    },
    {
      image: Pills,
      link: routerPath.ospId('tabletki-nikorette'),
    },
    {
      image: Bandage,
      link: routerPath.ospId('plastyr-nikorette'),
    },
  ];

  const reasons: ISwiperItem[] = [
    {
      image: ImmediatelyMore20,
      link: routerPath.categoryId({
        id: 'otkaz-srazu-bolee-20gz',
      }),
    },
    {
      image: GraduallyMore20,
      link: routerPath.categoryId({
        id: 'otkaz-postepenno-bolee-20gz',
      }),
    },
    {
      image: ImmediatelyLess20,
      link: routerPath.categoryId({
        id: 'otkaz-srazu-menee-20gz',
      }),
    },
    {
      image: GraduallyLess20,
      link: routerPath.categoryId({
        id: 'otkaz-postepenno-menee-20gz',
      }),
    },
    {
      image: Sticks,
      link: routerPath.categoryId({
        id: 'otkaz-ot-stikovgz',
      }),
    },
  ];

  const descriptions: ISwiperItem[] = [
    {
      image: Studied,
      link: routerPath.ospId('nikorette'),
    },
    {
      image: List,
      link: routerPath.ospId('nikorette'),
    },
    {
      image: Stability,
      link: routerPath.ospId('nikorette'),
    },
    {
      image: Easement,
      link: routerPath.ospId('nikorette'),
    },
  ];

  const secondDescriptions: ISwiperItem[] = [
    {
      image: Puff,
      link: routerPath.ospId('nikorette'),
    },
    {
      image: Dose,
      link: routerPath.ospId('nikorette'),
    },
    {
      image: Habit,
      link: routerPath.ospId('nikorette'),
    },
    {
      image: Cancel,
      link: routerPath.ospId('nikorette'),
    },
  ];

  return {
    [NikoretteSliderViews.PRODUCTS]: products,
    [NikoretteSliderViews.REASONS]: reasons,
    [NikoretteSliderViews.DESCRIPTIONS]: descriptions,
    [NikoretteSliderViews.SECOND_DESCRIPTIONS]: secondDescriptions,
  };
};
