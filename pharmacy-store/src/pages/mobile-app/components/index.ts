import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const MobileApp366 = defineAsyncComponent(() => import('./component.366.vue'));
const MobileAppGz = defineAsyncComponent(() => import('./component.gz.vue'));

export const MobileApp = useTheme({
  [THEME.THIRTY_SIX_SIX]: MobileApp366,
  [THEME.GZ]: MobileAppGz,
});
