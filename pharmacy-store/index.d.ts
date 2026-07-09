import { THEME } from '@/shared/lib/theme';

declare module 'nuxt/schema' {
  interface RuntimeConfig {
    public: {
      theme: THEME;
      isDefaultTheme: boolean;
      isGzTheme: boolean;
      isCacheEnabled: boolean;
      apiMediaUrl: string;
      isTinkoffAuth: boolean;
      isLotTheme: boolean;
      jivoSiteCode: string;
      gtmId: string;
      gtmAuth: string;
      gtmPreview: string;
      adsOwnerId: number;
      adsP1: string;
      adsP2: string;
    };
  }
}
