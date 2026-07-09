import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const FAQContent366 = defineAsyncComponent(() => import('./component.366.vue'));
const FAQContentGz = defineAsyncComponent(() => import('./component.gz.vue'));

export const FAQContent = useTheme({
  [THEME.THIRTY_SIX_SIX]: FAQContent366,
  [THEME.GZ]: FAQContentGz,
});
