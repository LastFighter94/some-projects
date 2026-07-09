import { RouteLocationRaw } from 'vue-router';
import { AbstractPagination } from '@/app/api';
import { FileFromServer } from '@/entities/product';

export interface NewsItemData {
  title: string;
  img: FileFromServer | null;
  date: string;
  link: RouteLocationRaw;
}
export type NewsPage = Omit<NewsItemData, 'link' | 'date'> & {
  content: string;
};
export interface NewsList {
  list: NewsItemData[];
  pagination: AbstractPagination;
}
