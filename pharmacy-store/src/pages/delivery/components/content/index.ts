import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const DeliveryContent366 = defineAsyncComponent(
  () => import('./component.366.vue'),
);
const DeliveryContentGz = defineAsyncComponent(
  () => import('./component.gz.vue'),
);

export const DeliveryContent = useTheme({
  [THEME.THIRTY_SIX_SIX]: DeliveryContent366,
  [THEME.GZ]: DeliveryContentGz,
});
