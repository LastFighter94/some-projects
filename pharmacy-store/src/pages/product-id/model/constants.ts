import { ProductPriceDto } from '@/entities/product';
import { ProductDisplaySliderEvents } from '@/pages/product-id/components/display-slider';

export enum PRODUCT_TABS {
  MAIN = 'Основное',
  ANALOGUES = 'Аналоги',
  AVAILABILITY = 'Наличие в аптеках',
  INSTRUCTIONS = 'Инструкция',
  QUESTIONS_ANSWERS = 'Вопросы и ответы',
  BUNDLE = 'Состав набора',
}
export enum PriceTypes {
  customer = 'customer',
}
export enum ProductFirstSectionEventNames {
  CHANGE_SELECTED_PRICE = 'changeSelectedPrice',
}
export interface ProductFirstSectionEvents extends ProductDisplaySliderEvents {
  (e: 'changeSelectedPrice', price: ProductPriceDto): void;
}
