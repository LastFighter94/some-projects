<template>
  <div
    :class="
      b(true, {
        'with-paddings': withPaddings,
        mobile: onlyMobile,
        desktop: !onlyMobile,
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
  onlyMobile: {
    type: Boolean,
    default: false,
  },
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
  max-width: 1600px;
  padding: 0;
  margin-left: auto;
  margin-right: auto;

  &--with-paddings.#{$block}--desktop {
    @include tablet {
      padding: 0 20px;
    }
  }

  &--with-paddings.#{$block}--mobile {
    padding: 0 16px;

    @include tablet {
      padding: 0;
    }
  }
}

.block-container--theme--366 {
  &.#{$block} {
    &--with-paddings.#{$block}--desktop {
      @include small-desktop {
        padding: 0 40px;
      }
    }
  }
}

.block-container--theme--gz {
  &.#{$block} {
    &--with-paddings.#{$block}--desktop {
      @include small-desktop {
        padding: 0 27.5px;
      }
    }
  }
}
</style>
