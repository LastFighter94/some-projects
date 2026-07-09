import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const LoyaltyCard366 = defineAsyncComponent(
  () => import('./component.366.vue'),
);
const LoyaltyCardGZ = defineAsyncComponent(() => import('./component.gz.vue'));

export const LoyaltyCard = useTheme({
  [THEME.THIRTY_SIX_SIX]: LoyaltyCard366,
  [THEME.GZ]: LoyaltyCardGZ,
});
