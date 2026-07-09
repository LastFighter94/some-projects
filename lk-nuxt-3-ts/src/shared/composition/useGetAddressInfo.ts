import { computed } from 'vue';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import type { PickupOffice } from '~/entities/dictionary/model';

export function useGetAddressInfo(officeToCompare: string | number) {
  const globalStore = useGlobalStore();

  const addressInfo = computed<PickupOffice | null>(() => {
    if (!officeToCompare) {
      return null;
    }

    const office = globalStore.getCatalog?.org?.pickup_offices?.find(
      (office) => {
        return Number(office.id) === officeToCompare;
      },
    );

    if (!office) {
      return null;
    }

    return {
      ...office,
      workingHours: office.workingHours.replace('22', '20'),
    };
  });

  return {
    addressInfo,
  };
}
