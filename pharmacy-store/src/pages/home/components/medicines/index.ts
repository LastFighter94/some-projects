import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const HomeMedicines366 = defineAsyncComponent(
  () => import('./component.366.vue'),
);
const HomeMedicinesGz = defineAsyncComponent(
  () => import('./component.gz.vue'),
);

export const HomeMedicines = useTheme({
  [THEME.THIRTY_SIX_SIX]: HomeMedicines366,
  [THEME.GZ]: HomeMedicinesGz,
});
