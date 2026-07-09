import { RouteLocationRaw } from 'vue-router';
import { AbstractPagination } from '@/app/api';
import { FileFromServer } from '@/entities/product';

export interface PromotionItemData {
  title: string;
  img: FileFromServer | null;
  date: string;
  link: RouteLocationRaw;
  owner: string;
  adId: string;
}
export type PromotionPage = Omit<PromotionItemData, 'link'> & {
  content: string;
  productIds: string[];
};
export interface PromotionList {
  list: PromotionItemData[];
  pagination: AbstractPagination;
}
