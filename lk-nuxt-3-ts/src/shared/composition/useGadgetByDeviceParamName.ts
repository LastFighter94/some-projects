import { computed, type Ref } from 'vue';
import type { Gadget } from '~/entities/dictionary/model';

export function useGadgetByDeviceParamName(
  deviceParam: Ref<string | undefined>,
  globalStore: any,
) {
  const gadget = computed<Gadget | null>(() => {
    const catalog = globalStore.getCatalog;
    if (!catalog || !deviceParam.value) return null;

    const targetName =
      deviceParam.value === 'АКБ БУ' ? 'АКБ "Б/У"' : deviceParam.value;

    return catalog.gadgets.find((el: Gadget) => el.name === targetName) || null;
  });

  return {
    gadget,
  };
}
