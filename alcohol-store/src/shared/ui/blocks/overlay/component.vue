<template>
  <div :class="b()" />
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('ui-overlay');
</script>

<style scoped lang="scss">
$block: 'ui-overlay';

.#{$block} {
  position: absolute;
  z-index: 10;
  max-width: 456px;
  width: 100%;
  height: 347px;
  background-color: rgba(0, 0, 0, 0.35);
}
</style>
