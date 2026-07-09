<template>
  <div :class="b()">Repair page</div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';

const { b } = useStyle('repair-block');
</script>

<style scoped lang="scss">
$block: 'repair-block';

.#{$block} {
}
</style>
