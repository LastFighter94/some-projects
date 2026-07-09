<template>
  <div ref="refEl">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { onMounted, PropType, ref } from 'vue';
import { UtilityIntersectionObserverEvents } from '@/shared/ui/utility/intersection-observer/model.ts';

const emit = defineEmits(Object.values(UtilityIntersectionObserverEvents));

const props = defineProps({
  /**
   * Объект options IntersectionObserver
   */
  options: {
    type: Object as PropType<IntersectionObserverInit>,
    default: () => ({}),
  },
  /**
   * Проверять на isIntersecting
   */
  checkIfIntersecting: {
    type: Boolean,
    default: true,
  },
});

const refEl = ref<HTMLDivElement | null>(null);

const observer = ref<IntersectionObserver | null>(null);

onMounted(() => {
  try {
    if (refEl.value) {
      observer.value = new IntersectionObserver(
        ([entry], observer: IntersectionObserver) => {
          if (props.checkIfIntersecting) {
            if (entry?.isIntersecting) {
              /**
               * Событие срабатывает при пересечении контента с вьюпортом
               */
              emit(UtilityIntersectionObserverEvents.intersect, observer);
            }
          } else {
            /**
             * Событие срабатывает при пересечении контента с вьюпортом
             */
            emit(UtilityIntersectionObserverEvents.intersect, observer);
          }
        },
        props.options,
      );

      observer.value.observe(refEl.value);
    }
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  }
});
</script>

<style scoped lang="scss"></style>
