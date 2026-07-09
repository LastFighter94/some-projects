<template>
  <div :class="b()">
    <SliderWrapper
      :options="options"
      :name="name"
      :button-text="buttonText"
      :with-margin="withMargin"
    >
      <ProductsSlider
        :id="id"
        :products="products"
        :with-image="withImage"
        :dirty-hack-id="dirtyHackId"
        :icon-ring="iconRing"
      />
    </SliderWrapper>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SliderWrapper } from '~/features/slider/slider-wrapper';
import { ProductsSlider } from '~/features/slider/products-slider';
import type { ProductSearchDto } from '~/entities/product/model/server-model.ts';

const { b } = useStyle('products-block');

defineProps<{
  products: ProductSearchDto[];
  name: string;
  buttonText?: string;
  id: number;
  options?: string[];
  withImage?: boolean;
  dirtyHackId?: number;
  withMargin?: boolean;
  iconRing?: boolean;
}>();
</script>

<style lang="scss">
$block: 'products-block';

.#{$block} {
  display: flex;
  flex-direction: column;
}
</style>
