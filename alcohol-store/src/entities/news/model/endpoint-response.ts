import { type ServerAbstractPaginationResponse } from '@/app/api';
import { type NewsFromServer } from './server-model.ts';

export type GetListNews = ServerAbstractPaginationResponse<NewsFromServer>;
