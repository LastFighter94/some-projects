import { type RouteLocationRaw } from 'vue-router';
import { type AbstractPagination } from '@/app/api';
import { type FileFromServer } from '~/entities/product/model';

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
