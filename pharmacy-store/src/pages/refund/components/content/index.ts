import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const RefundContent366 = defineAsyncComponent(
  () => import('./component.366.vue'),
);
const RefundContentGz = defineAsyncComponent(
  () => import('./component.gz.vue'),
);

export const RefundContent = useTheme({
  [THEME.THIRTY_SIX_SIX]: RefundContent366,
  [THEME.GZ]: RefundContentGz,
});
