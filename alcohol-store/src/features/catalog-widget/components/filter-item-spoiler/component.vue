<template>
  <div :class="b()" :style="{ rowGap: `${gap}px` }">
    <div :class="b('header')" @click="toggleShowState()">
      <h4 :class="b('title')">
        {{ name }}
      </h4>

      <SvgIcon
        :name="'arrowRight'"
        :class="b('icon', { open: isOpen, close: !isOpen })"
      />
    </div>
    <div v-show="isOpen">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style.ts';

const { b } = useStyle('filter-spoiler');

const props = withDefaults(
  defineProps<{ name: string; defaultOpen?: boolean; gap?: number | string }>(),
  {
    defaultOpen: false,
    gap: 0,
  },
);
const isOpen = ref<boolean>(props.defaultOpen ?? false);

function toggleShowState() {
  isOpen.value = !isOpen.value;
}
</script>

<style scoped lang="scss">
$block: 'filter-spoiler';

.#{$block} {
  display: flex;
  flex-direction: column;

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
  }

  &__title {
    @include font(h5);
  }

  &__icon--open {
    transform: rotate(-90deg);
  }

  &__icon--close {
    transform: rotate(90deg);
  }
}
</style>
