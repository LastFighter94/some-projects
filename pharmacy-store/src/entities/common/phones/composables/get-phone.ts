import { useRuntimeConfig } from 'nuxt/app';
import { THEME } from '@/shared/lib/theme';
import { phones } from '@/entities/common/phones/model';
import { useCityStore } from '@/entities/city';

export default function getPhone() {
  const {
    public: { theme },
  } = useRuntimeConfig();
  const cityStore = useCityStore();
  const { MOS, other } = phones[theme as THEME];

  return cityStore.activeRegion?.regionId === 'MOS' ? MOS : other;
}
