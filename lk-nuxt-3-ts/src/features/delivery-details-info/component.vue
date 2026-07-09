<template>
  <p :class="b('')">
    <SvgIcon :name="'svgDeliveryDetails'" :width="'24px'" :height="'24px'" />

    {{ rL.gettingMethodText.one }}
  </p>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { rL } from '~/shared/locale/ru.ts';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('delivery-details-info');
</script>

<style scoped lang="scss">
$block: 'delivery-details-info';

.#{$block} {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border: 1px solid color('bg-neutral-subtle');
  border-radius: 16px;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%; /* 19.6px */
  letter-spacing: 0.12px;
}
</style>
