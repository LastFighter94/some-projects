import { RouteLocationRaw } from 'vue-router';
import { AbstractPagination } from '@/app/api';
import { FileFromServer } from '@/entities/product';

export interface ArticleItemData {
  title: string;
  img: FileFromServer | null;
  date: string;
  link: RouteLocationRaw;
}
export type ArticlePage = Omit<ArticleItemData, 'link' | 'date'> & {
  content: string;
};
export interface ArticleList {
  list: ArticleItemData[];
  pagination: AbstractPagination;
}
