import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const CookieContent366 = defineAsyncComponent(
  () => import('./component.366.vue'),
);
const CookieContentGz = defineAsyncComponent(
  () => import('./component.gz.vue'),
);

export const CookieWidget = useTheme({
  [THEME.THIRTY_SIX_SIX]: CookieContent366,
  [THEME.GZ]: CookieContentGz,
});
