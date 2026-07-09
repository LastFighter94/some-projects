<template>
  <div
    :class="
      b(true, {
        'with-paddings': withPaddings,
      })
    "
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style.ts';

const { b } = useStyle('block-container');
defineProps({
  withPaddings: {
    type: Boolean,
    default: true,
  },
});
</script>

<style scoped lang="scss">
$block: block-container;

.#{$block} {
  width: 100%;
  padding: 0;
  margin-left: auto;
  margin-right: auto;

  @include small-desktop {
    max-width: 1000px;
  }

  @include desktop {
    max-width: 1150px;
  }

  @include over-desktop {
    max-width: 1360px;
  }

  &--with-paddings {
    padding: 0 16px;

    @include small-desktop {
      padding: 0;
    }
  }
}
</style>
