import Button366 from './component.366.vue';
import ButtonGz from './component.gz.vue';
import { useTheme, THEME } from '@/shared/lib/theme';

export const DemoButton = useTheme({
  [THEME.THIRTY_SIX_SIX]: Button366,
  [THEME.GZ]: ButtonGz,
});
