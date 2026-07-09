import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const Home366 = defineAsyncComponent(() => import('./366/component.vue'));
const HomeGz = defineAsyncComponent(() => import('./gz/component.vue'));

export const PrivacyPolicy = useTheme({
  [THEME.THIRTY_SIX_SIX]: Home366,
  [THEME.GZ]: HomeGz,
});
