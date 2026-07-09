import type { ServerAbstractPaginationRequest } from '~/app/api';

export interface ArticleSearchRequestDto
  extends ServerAbstractPaginationRequest {
  categoryId?: string;
}
