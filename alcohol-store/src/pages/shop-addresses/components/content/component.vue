<template>
  <div :class="b()">
    <ShopAddressesContentDesktop :class="b('desktop')" />

    <ShopAddressesContentMobile :class="b('mobile')" />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { ShopAddressesContentMobile } from '~/pages/shop-addresses/components/content/mobile';
import { ShopAddressesContentDesktop } from '~/pages/shop-addresses/components/content/desktop';

const { b } = useStyle('shop-addresses-content');
</script>

<style scoped lang="scss">
$block: 'shop-addresses-content';

.#{$block} {
  font-family: Manrope, serif;

  &__desktop {
    display: none !important;

    @include tablet {
      display: flex !important;
    }
  }

  &__mobile {
    display: flex !important;

    @include tablet {
      display: none !important;
    }
  }
}
</style>
