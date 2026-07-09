import {
  type AbstractPagination,
  type ServerAbstractPaginationRequest,
} from '@/app/api';

export function getPagination(
  total?: number,
  req: ServerAbstractPaginationRequest = { page: 1, size: 100 },
): AbstractPagination {
  return {
    currentPage: req.page,
    totalPages: total && total > 1 ? Math.ceil(total / req.size) : 1,
  };
}
