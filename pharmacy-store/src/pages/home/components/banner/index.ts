import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const HomeBanner366 = defineAsyncComponent(() => import('./component.366.vue'));
const HomeBannerGz = defineAsyncComponent(() => import('./component.gz.vue'));

export const HomeBanner = useTheme({
  [THEME.THIRTY_SIX_SIX]: HomeBanner366,
  [THEME.GZ]: HomeBannerGz,
});
