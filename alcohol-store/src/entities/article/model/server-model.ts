import type {
  FileFromServer,
  LocaleFromServer,
} from '~/entities/product/model';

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

export interface ArticleResponseFromServer extends ArticleFromServer {
  previewContent: string | null;
  categoryId: string | null;
  categoryName: string | null;
}

export interface ArticleCategoryFromServer {
  id: string;
  name: string;
  urlCode: string;
}
