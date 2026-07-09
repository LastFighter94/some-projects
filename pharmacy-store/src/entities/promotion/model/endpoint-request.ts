import { ServerAbstractPaginationRequest } from '@/app/api';

export interface GetListPromotionsRequest
  extends ServerAbstractPaginationRequest {
  showOnMainPage?: boolean;
  filterExpired?: boolean;
}
