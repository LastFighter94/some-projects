import { FileFromServer, LocaleFromServer } from '@/entities/product';
import { BannerSlotCode } from './constants.ts';

export interface BannerFromServer {
  id: string;
  name: string;
  slots: BannerSlotCode[];
  locales: LocaleFromServer;
  desktopBannerUrl: FileFromServer;
  mobileBannerUrl: FileFromServer;
  tabletBannerUrl: FileFromServer;
  url: string;
  owner: string;
  adId: string;
  sortIndex: number;
  active: boolean;
}
