import { ServerAbstractPaginationResponse } from '@/app/api';
import { ArticleFromServer } from './server-model.ts';

export type GetListArticles =
  ServerAbstractPaginationResponse<ArticleFromServer>;
