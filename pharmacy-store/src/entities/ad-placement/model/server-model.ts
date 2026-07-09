import { LocaleFromServer } from '@/entities/product';

export interface PlacementTabFromServer {
  id: string;
  createdAt: string;
  modifiedAt: string;
  title: string;
  locales: LocaleFromServer;
  sortIndex: number;
  productIds: string[];
  active: boolean;
}
