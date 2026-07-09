import { ref, computed, watchEffect, type Ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import type { Act } from '~/entities/subscription/model';

interface UseActFunctionalProps {
  act: Ref<Act>;
}

export function useActFunctional({ act }: UseActFunctionalProps) {
  const globalStore = useGlobalStore();
  const { getCurrentCity } = storeToRefs(globalStore);

  const descriptionState = ref<string[]>(['', '']);
  const descStateOneStr = ref('');
  const descStateTwoStr = ref('');

  watchEffect(() => {
    const desc = act.value?.descriptionState;

    if (!desc) {
      descriptionState.value = ['', ''];
    } else if (Array.isArray(desc)) {
      descriptionState.value = desc;
    } else {
      descriptionState.value = [desc, ''];
    }

    descStateOneStr.value = descriptionState.value[0] ?? '';
    descStateTwoStr.value = descriptionState.value[1] ?? '';
  });

  const city = computed(() => getCurrentCity.value);

  const gadgets = computed(() => {
    if (act.value?.items?.[0]) {
      return act.value.items;
    }
    return act.value?.models;
  });

  const ceo = computed(() => city.value?.signer ?? '-');

  const returnGadgets = computed(() => act.value?.returnItems ?? '-');

  return {
    // state
    globalStore,
    descriptionState,
    descStateOneStr,
    descStateTwoStr,

    // computed
    city,
    gadgets,
    ceo,
    returnGadgets,
  };
}
