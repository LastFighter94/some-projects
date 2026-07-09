<template>
  <div :style="containerStyle">
    <client-only>
      <UtilityIntersectionObserver @intersect="onIntersect">
        <UiSkeleton v-if="isLoading || !hydrationData" :height="height" />
      </UtilityIntersectionObserver>
    </client-only>

    <slot :data="hydrationData as T" />
  </div>
</template>

<script setup lang="ts" generic="T extends Record<string, any> | null">
import { PropType, onUnmounted } from 'vue';
import { useAsyncData } from 'nuxt/app';
import { UtilityIntersectionObserver } from '@/shared/ui/utility/intersection-observer';
import { useHydrationObserverStore } from './store.ts';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { HydrationStateValue } from './model.ts';

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  init: {
    type: Function as PropType<() => Promise<T>>,
    required: true,
  },
  height: {
    type: String,
    default: '150px',
  },
});
const emit = defineEmits(['update-value']);

const hydrationObserverStore = useHydrationObserverStore();
const hydrationData = computed(
  () => hydrationObserverStore.getState(props.id) as T,
);
const hasData = computed(() => hydrationObserverStore.hasState(props.id));
const containerStyle = computed(() =>
  !isLoading.value && !hasData.value ? 'display: none' : null,
);
const isLoading = ref<boolean>(!process.server && !hasData.value);

function setState(value: HydrationStateValue) {
  hydrationObserverStore.setState(props.id, value);
  emit('update-value', value);
}

async function onIntersect(observer: IntersectionObserver) {
  if (!hydrationData.value) {
    isLoading.value = true;

    try {
      const data = await props.init();

      isLoading.value = false;

      setState(data);
    } catch (e) {
      // eslint-disable-next-line
      console.error('onIntersect request Error', e);
    }

    observer.disconnect();
  }

  isLoading.value = false;
}

const { data } = await useAsyncData(
  `getHydrationObserver_${props.id}`,
  async () => {
    if (process.server) {
      const data = await props.init();

      return data;
    }

    return hydrationObserverStore.getState(props.id);
  },
);

setState(data.value);

onUnmounted(() => {
  hydrationObserverStore.clearState(props.id);
});
</script>

<style scoped lang="scss"></style>
