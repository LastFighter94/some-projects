import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const HeaderLine366 = defineAsyncComponent(() => import('./component.366.vue'));
const HeaderLineGz = defineAsyncComponent(() => import('./component.gz.vue'));

export const HeaderLine = useTheme({
  [THEME.THIRTY_SIX_SIX]: HeaderLine366,
  [THEME.GZ]: HeaderLineGz,
});
