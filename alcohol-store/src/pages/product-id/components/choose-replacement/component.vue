<template>
  <div :class="b()">
    <p :class="b('title')" />
    <div :class="b('replacement-products')">
      <ProductReplacementCard
        v-for="card in replacementCardInfo"
        :key="card.id"
        :class="b('card')"
        :title="card.title"
        :price="card.price"
        :image-url="card.image"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ProductReplacementCard } from '~/pages/product-id/components/replacement-product';
import img1 from '~/assets/images/product/img.png';
import img2 from '~/assets/images/product/img2.png';
import img3 from '~/assets/images/product/img3.png';
import { useStyle } from '~/shared/lib/style';

const replacementCardInfo = [
  {
    id: 0,
    image: img1,
    title: 'Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л',
    price: 5800,
  },
  {
    id: 1,
    image: img2,
    title: 'Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л',
    price: 1224,
  },
  {
    id: 2,
    image: img3,
    title: 'Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л',
    price: 3563,
  },
];

const { b } = useStyle('product-choose-replacement');
</script>

<style scoped lang="scss">
$block: 'product-choose-replacement';

.#{$block} {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 4px 20px;
  margin-top: 8px;
  border-radius: 16px;
  background: color(light-grey);

  &__replacement-products {
    display: flex;
    flex-direction: column-reverse;
  }

  &__card {
    &:nth-of-type(2) {
      border-top: 1px solid color(grey-line);
      border-bottom: 1px solid color(grey-line);
    }
  }
}
</style>
