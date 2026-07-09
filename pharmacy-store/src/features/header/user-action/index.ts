import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const HeaderUserAction366 = defineAsyncComponent(
  () => import('./component.366.vue'),
);
const HeaderUserActionGz = defineAsyncComponent(
  () => import('./component.gz.vue'),
);

export const HeaderUserAction = useTheme({
  [THEME.THIRTY_SIX_SIX]: HeaderUserAction366,
  [THEME.GZ]: HeaderUserActionGz,
});
