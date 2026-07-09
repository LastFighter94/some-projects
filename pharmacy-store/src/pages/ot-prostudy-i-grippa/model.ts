import { RouteLocationRaw } from 'vue-router';
import RunnyNoseD from '@/public/ot-prostudy-i-grippa/swiper/runny-nose-d.png';
import RunnyNoseM from '@/public/ot-prostudy-i-grippa/swiper/runny-nose-m.png';
import ColdD from '@/public/ot-prostudy-i-grippa/swiper/cold-d.png';
import ColdM from '@/public/ot-prostudy-i-grippa/swiper/cold-m.png';
import CoughD from '@/public/ot-prostudy-i-grippa/swiper/cough-d.png';
import CoughM from '@/public/ot-prostudy-i-grippa/swiper/cough-m.png';
import ThroatD from '@/public/ot-prostudy-i-grippa/swiper/throat-d.png';
import ThroatM from '@/public/ot-prostudy-i-grippa/swiper/throat-m.png';
import { routerPath } from '@/router';

interface ISwiperItem {
  imageDesktop: string;
  imageMobile: string;
  link: RouteLocationRaw;
}

export const swiperItems = () => {
  const items: ISwiperItem[] = [
    {
      imageDesktop: RunnyNoseD,
      imageMobile: RunnyNoseM,
      link: routerPath.search({ text: 'тизин' }),
    },
    {
      imageDesktop: ColdD,
      imageMobile: ColdM,
      link: routerPath.search({ text: 'ринзасип' }),
    },
    {
      imageDesktop: CoughD,
      imageMobile: CoughM,
      link: routerPath.search({ text: 'доктор+мом' }),
    },
    {
      imageDesktop: ThroatD,
      imageMobile: ThroatM,
      link: routerPath.search({ text: 'гексорал' }),
    },
  ];
  return items;
};
