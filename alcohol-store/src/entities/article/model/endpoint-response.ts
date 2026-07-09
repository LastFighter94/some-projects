import { type ServerAbstractPaginationResponse } from '@/app/api';
import {
  type ArticleCategoryFromServer,
  type ArticleResponseFromServer,
} from './server-model.ts';

export type GetListArticles =
  ServerAbstractPaginationResponse<ArticleResponseFromServer>;

export type GetListArticleCategories =
  ServerAbstractPaginationResponse<ArticleCategoryFromServer>;
