import { defineAsyncComponent } from 'vue';
import { useTheme, THEME } from '@/shared/lib/theme';

const CertificatesBody366 = defineAsyncComponent(
  () => import('./components.366.vue'),
);
const CertificatesBodyGz = defineAsyncComponent(
  () => import('./components.gz.vue'),
);

export const CertificatesBody = useTheme({
  [THEME.THIRTY_SIX_SIX]: CertificatesBody366,
  [THEME.GZ]: CertificatesBodyGz,
});
