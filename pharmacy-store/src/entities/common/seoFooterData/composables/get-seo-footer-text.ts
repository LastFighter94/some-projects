import { useRuntimeConfig } from 'nuxt/app';
import { THEME } from '@/shared/lib/theme';
import { seoFooterText } from '@/entities/common/seoFooterData/model';
import { useCityStore } from '@/entities/city';

export default function getSeoFooterText() {
  const {
    public: { theme },
  } = useRuntimeConfig();
  const cityStore = useCityStore();
  const city = cityStore.activeCityName;

  return seoFooterText(theme as THEME, city);
}
