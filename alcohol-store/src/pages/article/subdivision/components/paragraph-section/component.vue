<template>
  <div :class="b('')">
    <slot name="content" />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('subdivision-paragraph-section');
</script>
<style scoped lang="scss">
$block: 'subdivision-paragraph-section';

.#{$block} {
  @include small-desktop {
    width: 100%;
    max-width: 747px;
  }
}
</style>
