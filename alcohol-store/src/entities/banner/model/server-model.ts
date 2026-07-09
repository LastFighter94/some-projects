import {
  type FileFromServer,
  type LocaleFromServer,
} from '~/entities/product/model';
import { BannerSlotCode } from './constants.ts';
import type { ServerAbstractPaginationRequest } from '~/app/api';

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

export interface AdvancedBannerSearchRequestDto
  extends ServerAbstractPaginationRequest {
  sort?: string | 'modifiedAt';
  desc?: boolean;
  q?: string;
  searchQuery?: string;
  categoryId?: string;
  productId?: string;
}
