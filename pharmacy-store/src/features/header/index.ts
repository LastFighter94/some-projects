import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const Header366 = defineAsyncComponent(() => import('./component.366.vue'));
const HeaderGz = defineAsyncComponent(() => import('./component.gz.vue'));

export const HeaderWidget = useTheme({
  [THEME.THIRTY_SIX_SIX]: Header366,
  [THEME.GZ]: HeaderGz,
});
