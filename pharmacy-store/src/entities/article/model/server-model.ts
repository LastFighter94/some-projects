import { FileFromServer, LocaleFromServer } from '@/entities/product';

export interface ArticleFromServer {
  id: string;
  title: string;
  seoCode: string;
  content: string;
  teaserImage: FileFromServer;
  locales: LocaleFromServer;
  active: boolean;
  createdAt: string;
  modifiedAt: string;
}
