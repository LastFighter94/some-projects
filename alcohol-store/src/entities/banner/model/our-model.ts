import { type BannerFromServer } from './server-model.ts';

export type BannerSection = BannerFromServer | null;

// ---------------
// STORE MODEL
// ---------------

export type GetBannerListOptions = { categoryId: string };
