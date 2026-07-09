import { FileFromServer, LocaleFromServer } from '@/entities/product';

export interface PromotionFromServer {
  id: string;
  title: string;
  seoCode: string;
  startDate: string | null;
  endDate: string | null;
  showOnMainPage: boolean;
  mainPageTitle: string;
  content: string;
  teaserImage: FileFromServer;
  pageImage: FileFromServer;
  locales: LocaleFromServer;
  sortIndex: number;
  active: boolean;
  owner: string;
  adId: string;
  createdAt: string;
  modifiedAt: string;
  productIds: string[];
}
