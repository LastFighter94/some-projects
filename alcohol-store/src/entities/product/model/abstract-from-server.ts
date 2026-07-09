import type { BreadcrumbFromServer } from '~/entities/product/model/breadcrumb';

interface DefaultMetadataServer {
  breadcrumbs?: BreadcrumbFromServer[] | null;
}
export interface AbstractResponseFromServer {
  metadata?: DefaultMetadataServer;
}

export interface AbstractPageResponseFromServer<T>
  extends AbstractResponseFromServer {
  data: T & {
    name: string;
    url: string;
  };
}

export interface AbstractPaginationFromServer<T> {
  items: T[];
  total: number;
}

export interface LocaleFromServer {
  countryId: string;
  baseStoreId: string;
}
