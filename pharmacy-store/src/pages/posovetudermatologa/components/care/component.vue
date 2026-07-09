<template>
  <UiContainer>
    <div :class="b(true)">
      <div :class="b('tabs')">
        <div
          v-for="(tab, index) in tabs"
          :key="index"
          :class="b('tab', { active: activeIndex === index })"
          @click="setActive(index)"
        >
          {{ tab.name }}
        </div>
      </div>
    </div>
    <div :class="b(true)">
      <UiSkeleton v-if="isLoading" height="358px" />
      <template v-else>
        <div :class="b('banner-section')">
          <ProductSwiper
            v-if="customProducts?.length"
            :products="customProducts as ProductCardData[]"
            navigation-props
          />
        </div>
      </template>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { ProductSwiper } from '@/features/product/products-swiper';
import useBrandProducts from '@/entities/brand-products/composables/useBrandProducts';
import { BrandProductCodes } from '@/entities/brand-products/model';
import { ProductCardData } from '@/features/product/card';

const { fetchCustomProducts, customProducts, isLoading } = useBrandProducts();

onMounted(async () => {
  await fetchCustomProducts(tabs[0].code);
});

const tabs = [
  {
    name: 'ОЧИЩЕНИЕ: ПОШАГОВАЯ ИНСТРУКЦИЯ',
    code: BrandProductCodes.POSOVETUDERMATOLOGA_CLEANSING,
  },
  {
    name: 'ОПТИМАЛЬНАЯ ЗАЩИТА ЛЕТОМ',
    code: BrandProductCodes.POSOVETUDERMATOLOGA_ASSETS,
  },
  {
    name: 'БОРЬБА С ПИГМЕНТАЦИЕЙ',
    code: BrandProductCodes.POSOVETUDERMATOLOGA_PIGMENTATION,
  },
];

const activeIndex = ref<number | null>(0);

async function setActive(index: number) {
  activeIndex.value = index;
  await fetchCustomProducts(tabs[index].code);
}

const { b } = useStyle('tabs-container');
</script>

<style scoped lang="scss">
$block: 'tabs-container';

.#{$block} {
  padding: 18px 10px 0 10px;

  @include tablet {
    padding: 52px 0 54px 0;
  }

  &__tabs {
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include small-desktop {
      flex-direction: row;
      gap: 8px;
    }
  }

  &__banner-section {
    padding: 0 16px;
    margin-bottom: 20px;

    @include desktop {
      padding: 0 20px;
    }
  }

  &__tab {
    color: color(black-dark);
    background-color: color(pearl-breeze);
    width: 100%;
    text-align: center;
    padding: 17px 15px;
    border-radius: 50px;
    white-space: nowrap;
    cursor: pointer;

    @include tablet {
      @include fontRegH4;
    }

    &--active {
      background-color: color(citrus-blaze);
      color: white;
    }
  }
}
</style>
