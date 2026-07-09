<template>
  <div :class="b()">Work page</div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';

const { b } = useStyle('work-page-block');
</script>

<style scoped lang="scss">
$block: 'work-page-block';

.#{$block} {
}
</style>
