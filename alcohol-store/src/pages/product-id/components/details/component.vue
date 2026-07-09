<template>
  <div :class="b()">
    <ProductDetailsDescription />
    <ProductMainInfo
      :show-all-label="showAllLabel"
      title="Характеристики"
      :items="items || []"
    />
    <ProductDetailsAboutBrand />
  </div>
</template>

<script setup lang="ts">
import { ProductDetailsDescription } from '~/pages/product-id/components/details/description';
import { ProductMainInfo } from '~/pages/product-id/components/main-info';
import { ProductDetailsAboutBrand } from '~/pages/product-id/components/details/about-brand';
import type { IAttributeData } from '~/pages/product-id/model';
import { useStyle } from '~/shared/lib/style';

defineProps<{
  showAllLabel?: string;
  items?: IAttributeData[];
}>();

const { b } = useStyle('product-details');
</script>

<style scoped lang="scss">
$block: 'product-details';

.#{$block} {
  margin-top: 28px;
}
</style>
