import {
  type FileFromServer,
  type LocaleFromServer,
} from '~/entities/product/model';

export interface NewsFromServer {
  id: string;
  title: string;
  seoCode: string;
  content: string;
  teaserImage: FileFromServer;
  pageImage: FileFromServer;
  locales: LocaleFromServer;
  active: boolean;
  createdAt: string;
  modifiedAt: string;
}
