import { FileFromServer, LocaleFromServer } from '@/entities/product';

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
