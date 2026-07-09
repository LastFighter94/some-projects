import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const HeaderSidebar366 = defineAsyncComponent(
  () => import('./component.366.vue'),
);
const HeaderSidebarGz = defineAsyncComponent(
  () => import('./component.gz.vue'),
);

export const HeaderSidebar = useTheme({
  [THEME.THIRTY_SIX_SIX]: HeaderSidebar366,
  [THEME.GZ]: HeaderSidebarGz,
});
