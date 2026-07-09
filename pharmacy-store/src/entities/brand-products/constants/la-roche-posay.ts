import CosmeticCategory1 from '@/public/placeholder/global/la-roche-posay/cosmetic-categories/image-1.jpg';
import CosmeticCategory2 from '@/public/placeholder/global/la-roche-posay/cosmetic-categories/image-2.jpg';
import CosmeticCategory3 from '@/public/placeholder/global/la-roche-posay/cosmetic-categories/image-3.jpg';
import CosmeticCategory4 from '@/public/placeholder/global/la-roche-posay/cosmetic-categories/image-4.jpg';
import CosmeticCategory5 from '@/public/placeholder/global/la-roche-posay/cosmetic-categories/image-5.jpg';
import CosmeticCategory6 from '@/public/placeholder/global/la-roche-posay/cosmetic-categories/image-6.jpg';
import CosmeticCategory7 from '@/public/placeholder/global/la-roche-posay/cosmetic-categories/image-7.jpg';
import CosmeticCategory8 from '@/public/placeholder/global/la-roche-posay/cosmetic-categories/image-8.jpg';
import { routerPath } from '@/router';
import { SliderItems } from '@/entities/brand-products/model';

export const laRocheSliderItems = () => {
  const firstGroup: SliderItems[] = [
    {
      image: CosmeticCategory1,
      link: routerPath.categoryId({ id: 'atopija-lrp-gz' }),
    },
    {
      image: CosmeticCategory2,
      link: routerPath.categoryId({ id: 'akne-lrp-gz' }),
    },
    {
      image: CosmeticCategory3,
      link: routerPath.categoryId({ id: 'chuvstvitelnaja-kozha-lrp-gz' }),
    },
    {
      image: CosmeticCategory4,
      link: routerPath.categoryId({ id: 'antivozrast-lrp-gz' }),
    },
  ];

  const secondGroup = [
    {
      image: CosmeticCategory5,
      link: routerPath.categoryId({ id: 'zashhita-ot-solnca-lrp-gz' }),
    },
    {
      image: CosmeticCategory6,
      link: routerPath.categoryId({ id: 'pigmentacija-lrp-gz' }),
    },
    {
      image: CosmeticCategory7,
      link: routerPath.categoryId({ id: 'vosstanovlenie-kozhi-lrp-gz' }),
    },
    {
      image: CosmeticCategory8,
      link: routerPath.categoryId({ id: 'nabory-lrp-gz' }),
    },
  ];
  return {
    firstGroup,
    secondGroup,
  };
};
