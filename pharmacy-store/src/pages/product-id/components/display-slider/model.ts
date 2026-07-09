export enum ProductDisplaySliderEventNames {
  SELECTED_SLIDE = 'selectedSlide',
}
export interface ProductDisplaySliderEvents {
  (e: 'selectedSlide', index: number): void;
}
