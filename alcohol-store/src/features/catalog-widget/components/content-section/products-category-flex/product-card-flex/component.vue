<template>
  <ProductsCardFlexDesktop
    :class="b('desktop')"
    :product="product"
    :index="index"
    :icon-ring="iconRing"
    @similar="onSimilar"
    @favorite="onFavorite"
  />
  <ProductsCardFlexMobile
    :class="b('mobile')"
    :product="product"
    :index="index"
    :icon-ring="iconRing"
    @similar="onSimilar"
    @favorite="onFavorite"
  />
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import ProductsCardFlexDesktop from './desktop/component.vue';
import ProductsCardFlexMobile from './mobile/component.vue';
import type { ProductFromList } from '~/entities/product/model/server-model.ts';

withDefaults(
  defineProps<{
    product: ProductFromList;
    index: number;
    iconRing?: boolean;
  }>(),
  { iconRing: false },
);

const emits = defineEmits(['similar', 'favorite']);

function onSimilar() {
  emits('similar');
}

function onFavorite() {
  emits('favorite');
}

const { b } = useStyle('products-card-flex');
</script>

<style scoped lang="scss">
$block: 'products-card-flex';

/* Блок products-card-flex */
.#{$block} {
  &__desktop {
    display: none !important;

    @include tablet {
      display: flex !important;
      margin-bottom: 20px;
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
