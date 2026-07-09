<template>
  <div :class="b()">
    <div :class="b('swiper-block')">
      <ProductsBlock
        :id="3"
        name="Похожие товары"
        :products="similarProductsModal"
      />
    </div>

    <div :class="b('similar-block-mobile')">
      <div :class="b('similar-block-grid')">
        <p :class="b('similar-block-title')">
          Похожие товары
          <SvgIcon name="exit" width="20" height="20" @click="onExit" />
        </p>
        <ProductCardGrid
          v-for="(product, index) in similarProductsModal"
          :key="product.id"
          :product="product"
          :index="index"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { ProductsBlock } from '~/features//products-block';
import { ProductCardGrid } from '~/features//product-card-grid';
import { similarProductsModal } from '~/pages/profile/waiting-list/components/similal-products-modal/model';
import { useStyle } from '~/shared/lib/style';

const emits = defineEmits(['exit']);

function onExit() {
  emits('exit');
}

const { b } = useStyle('similar-products-modal');
</script>

<style scoped lang="scss">
$block: 'similar-products-modal';

.#{$block} {
  width: 100%;

  &__swiper-block {
    display: none;

    @include small-desktop {
      display: block;
      width: 100%;
    }
  }

  &__similar-block-mobile {
    @include small-desktop {
      display: none;
    }
  }

  &__similar-block-grid {
    position: relative;
    margin-top: 40px;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 5px;

    @include small-desktop {
      display: none;
    }
  }

  &__similar-block-title {
    position: fixed;
    top: 55px;
    left: 0;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 20px 16px;
    border-radius: 24px 24px 0 0;
    background-color: white;
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include tablet {
      display: none;
    }
  }
}
</style>
