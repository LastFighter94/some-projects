import { ServerAbstractPaginationResponse } from '@/app/api';
import { PromotionFromServer } from './server-model.ts';

export type GetListPromotions =
  ServerAbstractPaginationResponse<PromotionFromServer>;
