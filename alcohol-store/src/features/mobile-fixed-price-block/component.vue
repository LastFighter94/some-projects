<template>
  <div :class="b({ 'position-underline': underline })">
    <slot name="content" />
  </div>
</template>

<script setup lang="ts">
// import { ref } from 'vue';

import { useStyle } from '~/shared/lib/style';

withDefaults(
  defineProps<{
    underline?: boolean;
  }>(),
  {
    underline: false,
  },
);

// const count = ref(0);

const { b } = useStyle('mobile-fixed-price-block');
</script>

<style scoped lang="scss">
$block: 'mobile-fixed-price-block';

.#{$block} {
  padding: 8px 16px;
  position: fixed;
  bottom: 53px;
  left: 0;
  z-index: 1000;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: color(white);

  @include small-desktop {
    display: none;
  }

  &--position-underline {
    bottom: 0;
  }
}
</style>
