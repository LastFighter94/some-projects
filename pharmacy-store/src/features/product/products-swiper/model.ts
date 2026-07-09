import { SwiperOptions } from 'swiper/types';
import { THEME } from '@/shared/lib/theme';

export const breakPoints = (isCheckoutRecommended: boolean) => {
  const breakPoints366: SwiperOptions['breakpoints'] = {
    481: {
      slidesPerView: 3,
    },
    768: {
      slidesPerView: 4,
    },
    960: {
      slidesPerView: 5,
    },
    1192: {
      slidesPerView: 6,
    },
  };

  const breakPointsGZ: SwiperOptions['breakpoints'] = {
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
    1280: {
      slidesPerView: 5,
    },
    1600: {
      slidesPerView: isCheckoutRecommended ? 4 : 6,
    },
  };

  return {
    [THEME.THIRTY_SIX_SIX]: breakPoints366,
    [THEME.GZ]: breakPointsGZ,
    [THEME.LOT]: breakPoints366,
  };
};
