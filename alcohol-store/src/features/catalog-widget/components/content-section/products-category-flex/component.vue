<template>
  <div :class="b()">
    <template v-if="isLoading">
      <SkeletonProductCardFlex v-for="i in skeletonCount" :key="i" />
    </template>
    <template v-else>
      <template v-for="(item, index) in products">
        <CatalogBanner
          v-if="catalogWidgetStore.bannerState.positions.includes(index + 1)"
          :key="index"
          :position="index + 1"
        />
        <CocktailBanner
          v-else-if="index + 1 === catalogWidgetStore.cocktailBannerPosition"
          :key="`${index}-cocktail`"
        />
        <ProductsCardFlex
          v-else
          :key="item.id"
          :product="item"
          :index="index"
        />
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import ProductsCardFlex from './product-card-flex/component.vue';
import type { ProductFromList } from '~/entities/product/model/server-model.ts';
import { SkeletonProductCardFlex } from '~/features/skeleton/product-card-flex';
import CatalogBanner from '~/features/catalog-widget/components/banner/component.vue';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';
import CocktailBanner from '~/features/catalog-widget/components/cocktail-banner/component.vue';

const { b } = useStyle('products-category-flex');

const catalogWidgetStore = useCatalogWidgetStore();

withDefaults(
  defineProps<{
    products?: ProductFromList[];
    isLoading?: boolean;
    skeletonCount: number;
  }>(),
  {
    products: undefined,
  },
);
</script>

<style scoped lang="scss">
$block: 'products-category-flex';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
