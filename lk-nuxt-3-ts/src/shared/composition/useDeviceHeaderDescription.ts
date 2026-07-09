import { computed } from 'vue';

export function useDeviceHeaderDescription(
  description: string,
  fallbackDescription: string,
  killTagsInStr: (value: string) => string,
) {
  const headerDeviceDescription = computed(() => {
    return killTagsInStr(description) || fallbackDescription;
  });

  return {
    headerDeviceDescription,
  };
}
