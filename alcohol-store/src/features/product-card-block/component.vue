<template>
  <ProductCardBlockDesktop
    :class="b('desktop')"
    :product="product"
    :index="index"
  />
  <ProductCardBlockMobile
    :class="b('mobile')"
    :product="product"
    :index="index"
  />
</template>

<script setup lang="ts">
import { ProductCardBlockMobile } from '~/features//product-card-block/mobile';
import { ProductCardBlockDesktop } from '~/features//product-card-block/desktop';
import { useStyle } from '~/shared/lib/style.ts';

defineProps<{
  product: {
    id: number;
    name: string;
    city: string;
    available: boolean;
    color: string;
    hasDiscount: boolean;
    url: string;
    checked?: boolean | undefined;
    hasCheckbox?: boolean | undefined;
  };
  index: number;
}>();

const { b } = useStyle('product-card-block');
</script>

<style scoped lang="scss">
$block: 'product-card-block';

/* Блок product-card */
.#{$block} {
  &__desktop {
    display: none;

    @include tablet {
      display: flex;
    }
  }

  &__mobile {
    display: flex;

    @include tablet {
      display: none;
    }
  }
}
</style>
