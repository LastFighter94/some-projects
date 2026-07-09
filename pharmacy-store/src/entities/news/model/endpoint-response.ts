import { ServerAbstractPaginationResponse } from '@/app/api';
import { NewsFromServer } from './server-model.ts';

export type GetListNews = ServerAbstractPaginationResponse<NewsFromServer>;
