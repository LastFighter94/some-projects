<template>
  <div :class="b(true)" @click.self="$emit('close')">
    <nav :class="b('nav')">
      <slot />
    </nav>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';

defineEmits(['close']);

const { b } = useStyle('header-catalog');
</script>

<style scoped lang="scss">
$block: 'header-catalog';
.#{$block} {
  position: absolute;
  left: 0;
  right: 0;
  transition: 0.3s;
  height: 100dvh;
  background-color: color(white-light);

  &__nav {
    display: flex;
    position: absolute;
    left: 0;
    right: 0;
    max-width: 1600px;
    margin: 0 auto;

    &:after {
      content: '';
      position: absolute;
      top: 0;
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

.#{$block}--theme--366 {
  top: 100%;

  .#{$block} {
    &__nav {
      &:after {
        left: 380px;
      }
    }
  }
}

.#{$block}--theme--gz {
  top: 100%;

  .#{$block} {
    &__nav {
      &:after {
        left: 288px;
      }
    }
  }
}
</style>
