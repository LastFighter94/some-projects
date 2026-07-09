<template>
  <div :class="b()">
    <LicensesWidget />
  </div>
</template>

<script setup lang="ts">
import { LicensesWidget } from '~/pages/licenses/components/licenses-widget';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('licenses');
</script>

<style scoped lang="scss">
$block: 'licenses';

.#{$block} {
}
</style>
