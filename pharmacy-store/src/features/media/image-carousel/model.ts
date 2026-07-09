import { FileFromServer } from '@/entities/product';

export enum MediaImageCarouselEventNames {
  SLIDE_CLICK = 'slideClick',
}
export type MediaImageCarouselSlideClickEvent =
  | {
      slide: FileFromServer;
      index: number;
    }
  | number;
export interface MediaImageCarouselEvents {
  (e: 'slideClick', data: MediaImageCarouselSlideClickEvent): void;
}
