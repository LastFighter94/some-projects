import Antistress from '@/public/placeholder/global/evalar/antistress.jpg';
import WomenHealth from '@/public/placeholder/global/evalar/women-health.jpg';
import ManHealth from '@/public/placeholder/global/evalar/man-health.jpg';
import Beauty from '@/public/placeholder/global/evalar/beauty.jpg';
import { routerPath } from '@/router';
import { SliderItems } from '@/entities/brand-products/model';

export const evalarLabSliderItems = () => {
  const sliderItems: SliderItems[] = [
    {
      image: Antistress,
      link: routerPath.productId('gaba-500mg-kaps-60-628024'),
    },
    {
      image: WomenHealth,
      link: routerPath.productId(
        'multivitaminy-i-mineraly-zhenskie-tabl-90-624718',
      ),
    },
    {
      image: ManHealth,
      link: routerPath.productId(
        'multivitaminy-i-mineraly-muzhskie-tabl-90-625178',
      ),
    },
    {
      image: Beauty,
      link: routerPath.productId(
        'multi-kollagen-evalar-225-0-por-banka-632885',
      ),
    },
  ];
  return sliderItems;
};
