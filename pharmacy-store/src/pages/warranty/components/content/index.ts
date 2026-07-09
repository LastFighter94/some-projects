import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const Warranty366 = defineAsyncComponent(() => import('./component.366.vue'));
const WarrantyGz = defineAsyncComponent(() => import('./component.gz.vue'));

export const Warranty = useTheme({
  [THEME.THIRTY_SIX_SIX]: Warranty366,
  [THEME.GZ]: WarrantyGz,
});
