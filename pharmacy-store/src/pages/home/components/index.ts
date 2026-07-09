import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const Home366 = defineAsyncComponent(() => import('./component.366.vue'));
const HomeGz = defineAsyncComponent(() => import('./component.gz.vue'));

export const HomeWidget = useTheme({
  [THEME.THIRTY_SIX_SIX]: Home366,
  [THEME.GZ]: HomeGz,
});
