<template>
  <UiContainer :with-paddings="false">
    <div v-if="currentTab" :class="b()">
      <div v-if="currentTab.products.length" :class="b('cards')">
        <ProductCardSmallTile
          v-for="(slide, i) in currentTab.products"
          :key="slide.title + i"
          :class="b('card')"
          v-bind="{
            ...slide,
            isCheckoutRecommended: true,
            withSeparator: true,
          }"
        />
      </div>

      <div v-if="currentTab.products" :class="b('cards-swiper')">
        <div v-if="isLoading" :class="b('spinner')">
          <UiSpinLoader :size="CATALOG_SPINNER_SIZE" />
        </div>

        <ProductSwiper
          ref="productSwiperRef"
          :products="currentTab.products as ProductCardData[]"
          :navigation-props="true"
          @active-index-change="$emit('active-index-change', $event)"
        />
      </div>
      <div
        v-if="isLoading || !currentTab.fullyLoaded"
        :class="b('more', { loading: isLoading })"
        @click="updateProductsToDisplay"
      >
        <UiSpinLoader v-if="isLoading" />
        <p>Показать еще</p>
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { PropType, ref } from 'vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import { ProductCardData, ProductCardSmallTile } from '@/features/product/card';
import { useStyle } from '@/shared/lib/style';
import 'swiper/css';
import 'swiper/css/navigation';
import { ProductTabForMainPage } from '@/pages/home/components/medicines/model';
import { CATALOG_SPINNER_SIZE } from '@/shared/config';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { ProductSwiper } from '@/features/product/products-swiper';

defineProps({
  currentTab: {
    type: Object as PropType<ProductTabForMainPage | null>,
    default: () => null,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
});
const productSwiperRef = ref<Array<InstanceType<typeof ProductSwiper>>>([]);

const emit = defineEmits(['active-index-change', 'update-products']);

function updateProductsToDisplay() {
  emit('update-products');
}

const { b } = useStyle('home-medicines');

defineExpose({ productSwiperRef });
</script>

<style scoped lang="scss">
$block: 'home-medicines';

.#{$block} {
  &__cards {
    display: grid;
    grid-template-columns: 1fr 1fr;

    @include tablet {
      display: none;
    }
  }

  &__card {
    :deep(.product-card-poster__img) {
      max-height: 150px !important;
    }

    :deep(.product-card-footer) {
      justify-content: space-between !important;
    }

    :deep(.product-card-body__title) {
      height: 40px !important;
    }
  }

  &__cards-swiper {
    position: relative;
    min-height: 380px;
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__more {
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 4px;
    background: color(blue-gray-fon);
    padding: 8px 0;
    color: color(primary);
    font-weight: 500;
    line-height: 24px;
    margin: 16px 16px 0 16px;

    @include tablet {
      display: none;
    }
  }

  &__more--loading {
    p {
      display: none;
    }
  }

  &__spinner {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: color(white-light, 0.5);
    color: color(primary);
    z-index: 2;
  }
}
</style>
