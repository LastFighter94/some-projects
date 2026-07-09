<template>
  <div :class="b()">
    <template v-if="isLoading">
      <SkeletonProductCardGrid v-for="i in skeletonCount" :key="i" />
    </template>
    <template v-else>
      <template v-for="(item, index) in products" :key="item.id">
        <ProductCardGrid :product="item" :index="index" />
        <CatalogBanner
          v-if="catalogWidgetStore.bannerState.positions.includes(index + 1)"
          :position="index + 1"
          vertical-banner
        />
        <CocktailBanner
          v-else-if="index + 1 === catalogWidgetStore.cocktailBannerPosition"
        />
      </template>
    </template>

    <!--    <button type="button" @click="nextPage">Next page</button>-->
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { ProductCardGrid } from '~/features/product-card-grid';
import type { ProductFromList } from '~/entities/product/model/server-model.ts';
import { SkeletonProductCardGrid } from '~/features/skeleton/product-card-grid';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';
import CatalogBanner from '~/features/catalog-widget/components/banner/component.vue';
import CocktailBanner from '~/features/catalog-widget/components/cocktail-banner/component.vue';
import { AllowedCatalogWidgetQueryKey } from '~/entities/catalog/model';

const { b } = useStyle('products-category-grid');

const catalogWidgetStore = useCatalogWidgetStore();
const route = useRoute();
const router = useRouter();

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

function nextPage() {
  catalogWidgetStore.setAppendProducts(true);
  router.push({
    query: {
      ...route.query,
      [AllowedCatalogWidgetQueryKey.page]:
        Number(route.query[AllowedCatalogWidgetQueryKey.page] ?? 1) + 1,
    },
  });
}
</script>

<style scoped lang="scss">
$block: 'products-category-grid';

.#{$block} {
  font-family: Manrope, serif;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-gap: 10px;

  @include over-desktop {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
