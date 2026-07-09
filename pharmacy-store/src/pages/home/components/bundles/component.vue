<template>
  <UiContainer v-if="bundles.length">
    <div :class="b()">
      <div :class="b('title')">Наборы</div>

      <div :class="b('cards')">
        <ProductCardSmallTile
          v-for="(slide, i) in bundles"
          :key="slide.title + i"
          :class="b('card')"
          v-bind="{
            ...slide,
            isCheckoutRecommended: true,
            withSeparator: !isDefaultTheme,
          }"
        />
      </div>

      <div :class="b('cards-swiper')">
        <div v-if="isLoading" :class="b('spinner')">
          <UiSpinLoader :size="CATALOG_SPINNER_SIZE" />
        </div>

        <ProductSwiper
          ref="productSwiperRef"
          :products="bundles"
          navigation-props
          @active-index-change="onChangeIndex"
        />
      </div>

      <div
        v-if="isLoading || !isLoaded"
        :class="b('more', { loading: isLoading })"
        @click="onNextPage"
      >
        <UiSpinLoader v-if="isLoading" />
        <p>Показать еще</p>
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';
import 'swiper/css';
import 'swiper/css/navigation';
import { CATALOG_SPINNER_SIZE } from '@/shared/config';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { ProductSwiper } from '@/features/product/products-swiper';
import { catalogApi } from '@/entities/catalog';
import { routerName } from '@/router';
import { ProductCardData, ProductCardSmallTile } from '@/features/product/card';
import { serverLog } from '@/shared/lib/server-log.ts';

const productSwiperRef = ref<InstanceType<typeof ProductSwiper>>();

const bundles = ref<ProductCardData[]>([]);
const isLoading = ref(true);
const isLoaded = ref(false);
const page = ref(1);

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const { b } = useStyle('home-bundles');

function onChangeIndex() {
  const swiper = productSwiperRef.value?.swiperRef;

  const visibleSlides = (swiper?.params.slidesPerView as number) ?? 0;
  const activeIndex = swiper?.activeIndex ?? 0;

  const index = visibleSlides + activeIndex;

  if (index >= bundles.value.length) {
    page.value += 1;

    fetchProducts();
  }
}

function onNextPage() {
  page.value += 1;

  fetchProducts();
}

async function fetchProducts() {
  try {
    isLoading.value = true;

    const { formattedData: data } = await catalogApi.getCatalogPage(
      routerName.SEARCH,
      {
        page: page.value,
        size: 10,
        filters: {
          facets: {
            STRING: {
              discount: ['Набор'],
              prescription: ['нет'],
            },
          },
        },
      },
    );

    if (page.value === 1) {
      bundles.value = data?.products ?? [];
    } else if (!data?.products.length) {
      isLoaded.value = true;
    } else {
      bundles.value.push(...(data?.products ?? []));
    }
  } catch (error) {
    serverLog(error, true);
  } finally {
    isLoading.value = false;
  }
}

onMounted(() => {
  fetchProducts();
});
</script>

<style scoped lang="scss">
$block: 'home-bundles';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 46px 16px 0 16px;

  @include tablet {
    margin: 46px 0 0 0;
  }

  &__cards {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;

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

  &__title {
    font-size: 24px;
    font-weight: 500;
    line-height: 32px;

    @include small-desktop {
      font-size: 28px;
      font-weight: 500;
      line-height: 36px;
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

  &__cards-swiper {
    position: relative;
    min-height: 380px;
    display: none;

    @include tablet {
      display: block;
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
