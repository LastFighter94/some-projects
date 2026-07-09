<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <div :class="b()">
    <UiContainer>
      <img :class="b('banner')" :src="ProvitalHeader" alt="" />

      <div :class="b('products-list')">
        <ProductSwiper
          v-if="!isLoading && provitalEnergyProducts?.length"
          :products="provitalEnergyProducts as ProductCardData[]"
          navigation-props
        />
      </div>

      <div :class="b('products-list')">
        <ProductSwiper
          v-if="!isLoading && provitalEnergyTubeProducts?.length"
          :products="provitalEnergyTubeProducts as ProductCardData[]"
          navigation-props
        />
      </div>

      <img :class="b('banner')" :src="ProvitalFooter" alt="" />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { UiContainer } from '@/shared/ui/blocks/container';
import ProvitalHeader from '@/public/provital-energy/header.png';
import ProvitalFooter from '@/public/provital-energy/footer.png';
import { ProductCardData } from '@/features/product/card';
import { ProductSwiper } from '@/features/product/products-swiper';
import { productApi } from '@/entities/product';
import { BrandProductCodes } from '@/entities/brand-products/model';
import { catalogApi } from '@/entities/catalog';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { seoConfig } from '@/shared/config';

const cityStore = useCityStore();
const pageUrl = useRequestURL();
const isLoading = ref(false);
const provitalEnergyProducts = ref<ProductCardData[]>([]);
const provitalEnergyTubeProducts = ref<ProductCardData[]>([]);

onMounted(async () => {
  const { productIds: provitalEnergyProductsIds } =
    await productApi.getBrandProduct(BrandProductCodes.PROVITAL_ENERGY);
  const { productIds: provitalEnergyTubeProductsIds } =
    await productApi.getBrandProduct(BrandProductCodes.PROVITAL_ENERGY_TUBE);

  if (provitalEnergyProductsIds?.length) {
    provitalEnergyProducts.value =
      (await catalogApi.getCatalogProductsByIds(
        provitalEnergyProductsIds,
        BrandProductCodes.PROVITAL_ENERGY,
      )) || [];
  }

  if (provitalEnergyTubeProductsIds?.length) {
    provitalEnergyTubeProducts.value =
      (await catalogApi.getCatalogProductsByIds(
        provitalEnergyTubeProductsIds,
        BrandProductCodes.PROVITAL_ENERGY,
      )) || [];
  }
});

const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: 'Provital energy' },
];

useSeoMeta(seoConfig.provitalEnergy(pageUrl));
const { b } = useStyle('provital-energy');
</script>

<style scoped lang="scss">
$block: provital-energy;

.#{$block} {
  &__banner,
  &__products-list {
    width: 100%;
    margin-bottom: 20px;
  }
}
</style>
