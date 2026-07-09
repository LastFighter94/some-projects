<template>
  <div :class="b()">
    <ShopInfoBlock />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { ShopInfoBlock } from '~/features/shop-info-block';

const { b } = useStyle('shop-addresses-list');
</script>

<style scoped lang="scss">
$block: 'shop-addresses-list';

.#{$block} {
  font-family: Manrope, serif;
  background-color: color('light-grey');
  border-radius: 16px;
  padding: 20px 24px;
}
</style>
