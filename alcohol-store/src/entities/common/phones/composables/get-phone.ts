import { phones } from '~/entities/common/phones/model';
import { useCityStore } from '~/entities/city';

export default function getPhone() {
  const cityStore = useCityStore();
  const { MOS, SPE, REGIONS } = phones;
  const regionId = cityStore.activeRegion?.regionId;

  if (regionId === 'msk') {
    return MOS;
  }

  if (regionId === 'spe') {
    return SPE;
  }

  return REGIONS;
}
