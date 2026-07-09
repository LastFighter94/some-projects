<template>
  <div :class="b()" @click.self="$emit('close')">
    <nav :class="b('nav')">
      <slot />
    </nav>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';

defineEmits(['close']);

const { b } = useStyle('header-catalog-desktop');
</script>

<style scoped lang="scss">
$block: 'header-catalog-desktop';

.#{$block} {
  position: fixed;
  top: var(--header-height);
  left: 0;
  right: 0;
  height: calc(100dvh - var(--header-height));
  background-color: color('text-sc-two');
  z-index: 90;

  &__nav {
    position: relative;
    display: flex;
    //max-width: 1600px;
    margin: 0 auto;
    height: 90%;

    @include small-desktop {
      max-width: 1000px;
    }

    @include desktop {
      max-width: 1150px;
    }

    @include over-desktop {
      max-width: 1360px;
    }

    &:after {
      content: '';
      position: absolute;
      top: 0;
      left: 288px;
      width: 100%;
      height: 100%;
      opacity: 0.7;
      background-color: color(mine-shaft);
      transition: opacity 0.1s;

      @include small-desktop {
        display: none;
      }
    }
  }
}
</style>
