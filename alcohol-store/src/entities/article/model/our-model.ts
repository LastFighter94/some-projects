import { type RouteLocationRaw } from 'vue-router';
import { type AbstractPagination } from '@/app/api';
import { type FileFromServer } from '~/entities/product/model';

export interface ArticleItemData {
  title: string;
  categoryName: string;
  img: FileFromServer | null;
  date: string;
  link: RouteLocationRaw;
  previewContent: string | null;
  bottomText?: string;
}

export type ArticlePage = Pick<ArticleItemData, 'title' | 'img'> & {
  content: string;
};

export interface ArticleList {
  list: ArticleItemData[];
  pagination: AbstractPagination;
}
