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

export type ServerString = string | null;
export type ServerNumber = number | null;
export type ServerBoolean = boolean | null;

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
