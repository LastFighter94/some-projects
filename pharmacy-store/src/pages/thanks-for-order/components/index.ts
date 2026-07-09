import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const OrderConfirmed366 = defineAsyncComponent(
  () => import('./component.366.vue'),
);
const OrderConfirmedGZ = defineAsyncComponent(
  () => import('./component.gz.vue'),
);

export const OrderConfirmed = useTheme({
  [THEME.THIRTY_SIX_SIX]: OrderConfirmed366,
  [THEME.GZ]: OrderConfirmedGZ,
});
