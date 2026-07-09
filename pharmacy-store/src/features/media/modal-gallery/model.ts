import { Swiper as SwiperClass } from 'swiper/types';

export enum MediaModalGalleryEventNames {
  SWIPER_INIT = 'swiperInit',
  CLOSE = 'close',
}
export interface MediaModalGalleryEvents {
  (e: 'swiperInit', swiper: SwiperClass): void;
  (e: 'close'): void;
}
