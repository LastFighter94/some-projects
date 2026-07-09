import { AxiosError } from 'axios';
import { CheckoutInterfaceApi } from '@/entities/checkout';
import { UserInterfaceApi } from '@/entities/user/model';
import { BannerSlotCode } from '@/entities/banner';

export enum ImageFormatFromServer {
  L = 'L',
  L_RETINA = 'L_RETINA',
  M = 'M',
  M_RETINA = 'M_RETINA',
  ORIGINAL = 'ORIGINAL',
  S = 'S',
  S_RETINA = 'S_RETINA',
  XS = 'XS',
  XS_RETINA = 'XS_RETINA',
}

export interface AbstractPagination {
  currentPage: number;
  totalPages: number;
}

export interface ServerAbstractPaginationRequest<T = number> {
  page: T;
  size: T;
}

export interface ServerAbstractSearchDto<T = number>
  extends ServerAbstractPaginationRequest<T> {
  q: string;
}

export interface ServerAbstractSearchAdvancedDto<T = number>
  extends ServerAbstractSearchDto<T> {
  searchQuery?: string;
  categoryId?: string;
  productId?: string;
}

export interface ServerAbstractPaginationResponse<T> {
  items: T[];
  total: number;
}

export interface AbstractPaginationResponse<T> {
  list: T[];
  pagination: AbstractPagination;
}

export enum API_ERROR_CODE {
  PRODUCT_DEACTIVATED = 'PRODUCT_DEACTIVATED_ERROR_CODE',
}

export type ApiError = AxiosError<{
  error?: ApiErrorBody;
}>;

export interface ApiErrorBody {
  code: API_ERROR_CODE | string;
  message: string;
  id?: string;
  timestamp?: string;
  redirectUrl?: string;
  details?: any;
}

export interface FakeApiEntities {
  checkoutApi: CheckoutInterfaceApi;
  userApi: UserInterfaceApi;
}

export interface AbstractApiBody<S, F> {
  sourceData: S | null;
  formattedData: F | null;
  errorMessage: string | null;
}
