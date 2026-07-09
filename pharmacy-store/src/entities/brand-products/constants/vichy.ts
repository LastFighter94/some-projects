import CosmeticCategory1 from '@/public/placeholder/global/vichy/cosmetic-categories/image-1.jpg';
import CosmeticCategory2 from '@/public/placeholder/global/vichy/cosmetic-categories/image-2.jpg';
import CosmeticCategory3 from '@/public/placeholder/global/vichy/cosmetic-categories/image-3.jpg';
import CosmeticCategory4 from '@/public/placeholder/global/vichy/cosmetic-categories/image-4.jpg';
import CosmeticCategory5 from '@/public/placeholder/global/vichy/cosmetic-categories/image-5.jpg';
import CosmeticCategory6 from '@/public/placeholder/global/vichy/cosmetic-categories/image-6.jpg';
import CosmeticCategory7 from '@/public/placeholder/global/vichy/cosmetic-categories/image-7.jpg';
import CosmeticCategory8 from '@/public/placeholder/global/vichy/cosmetic-categories/image-8.jpg';
import { routerPath } from '@/router';
import { SliderItems } from '@/entities/brand-products/model';

export const vichySliderItems = () => {
  const {
    public: { isDefaultTheme },
  } = useRuntimeConfig();

  const firstGroup: SliderItems[] = [
    {
      image: CosmeticCategory1,
      link: routerPath.categoryId({
        id: isDefaultTheme
          ? 'vichy-bazovyj-ukhod-366'
          : 'vichy-bazovyj-ukhod-gz',
      }),
    },
    {
      image: CosmeticCategory2,
      link: routerPath.categoryId({
        id: isDefaultTheme
          ? 'vichy-problemnaja-kozha-366'
          : 'vichy-problemnaja-kozha-gz',
      }),
    },
    {
      image: CosmeticCategory3,
      link: routerPath.categoryId({
        id: isDefaultTheme
          ? 'vichy-ukhod-za-volosami-i-kozhej-golovy-366'
          : 'vichy-ukhod-za-volosami-i-kozhej-golovy-gz',
      }),
    },
    {
      image: CosmeticCategory4,
      link: routerPath.categoryId({
        id: isDefaultTheme
          ? 'vichy-antivozrastnoj-ukhod-366'
          : 'vichy-antivozrastnoj-ukhod-gz',
      }),
    },
  ];

  const secondGroup = [
    {
      image: CosmeticCategory5,
      link: routerPath.categoryId({
        id: isDefaultTheme
          ? 'vichy-zashhita-ot-solnca-366'
          : 'vichy-zashhita-ot-solnca-gz',
      }),
    },
    {
      image: CosmeticCategory6,
      link: routerPath.categoryId({
        id: isDefaultTheme
          ? 'vichy-zashhita-ot-solnca-366'
          : 'vichy-ochishhenie-gz',
      }),
    },
    {
      image: CosmeticCategory7,
      link: routerPath.categoryId({
        id: isDefaultTheme ? 'vichy-dezodoranty-366' : 'vichy-dezodoranty-gz',
      }),
    },
    {
      image: CosmeticCategory8,
      link: routerPath.categoryId({
        id: '/vichy-nabory-gz',
      }),
    },
  ];
  return {
    firstGroup,
    secondGroup,
  };
};
