<template>
  <div
    :class="
      b(true, {
        'is-product-page': isProductPage,
      })
    "
  >
    <UiAccordion is-default-open full :class="b('accordion')">
      <template #header>
        <h4 :class="b('subtitle')">{{ $t('checkout.setProfitable') }}</h4>
      </template>

      <div :class="b('content')">
        <div
          :class="['swiper-button-prev', `swiper-button-prev-${productId}`]"
        />
        <swiper
          :modules="modules"
          :space-between="8"
          :class="b('swiper-wrp', { initialize: !initializedSwiper })"
          :breakpoints="breakpoints"
          :navigation="navigationProps"
          @init="onInitSwiper"
        >
          <swiper-slide
            v-for="(bundle, index) in bundles"
            :key="index"
            :class="b('slide')"
          >
            <NuxtLink
              :class="b('bundle-img-link')"
              :to="routerPath.productId(bundle.url)"
            >
              <ProductImage
                :poster="bundle?.mainImage"
                :size="ProductImageSizes.XS"
                :class="b('bundle-image')"
              />

              <p :class="b('bundle-title')">
                {{ bundle.name }}
              </p>
            </NuxtLink>
            <div :class="b('price-amount')">
              <UiPrice
                is-flexed
                price-value-class="font-color-black"
                :price="getPrice(bundle.prices)"
                :discount-price="getDiscountPrice(bundle.prices)"
                :label="isGzTheme ? 'Ценa' : ''"
              >
                <ProductChip
                  :type="ProductChipType.DISCOUNT"
                  :data="getProductChipData(bundle.prices)"
                />
              </UiPrice>

              <AddToBasket
                v-if="isProductPage"
                :id="bundle.id"
                :item-type="OrderItemType.BUNDLE"
                :is-quick-purchase-allowed="false"
                :class="b('replace-btn')"
              />

              <FormButton
                v-else
                block
                :class="b('replace-btn')"
                :size="ButtonSize.SMALL"
                :style-type="ButtonStyle.FILLED"
                :is-loading="isBundleIdLoading[bundle.id]"
                @click="onReplaceItem(bundle)"
              >
                {{ $t('addToBasket.replaceOnBundle') }}
              </FormButton>
            </div>
          </swiper-slide>
        </swiper>
        <div
          :class="['swiper-button-next', `swiper-button-next-${productId}`]"
        />
      </div>
    </UiAccordion>
  </div>
</template>

<script setup lang="ts">
import { PropType, onMounted, reactive, ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { NavigationOptions, Swiper as SwiperClass } from 'swiper/types';
import { Navigation } from 'swiper/modules';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { UiAccordion } from '@/shared/ui/accordion';
import { routerPath } from '@/router';
import {
  ProductImage,
  ProductImageSizes,
} from '@/features/product/card/shared/image';
import { ProductChip, ProductChipType } from '@/features/product/chip';
import { UiPrice } from '@/shared/ui/price';
import { calcPercent } from '@/features/product/card';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { BundleDto } from '@/entities/product/model/bundle';
import { CustomerProductPrice } from '@/entities/product';
import { checkoutApi, OrderItemType } from '@/entities/checkout';
import { serverLog } from '@/shared/lib/server-log';
import { useCheckoutStore } from '@/entities/checkout/store';
import { AddToBasket } from '@/features/product/add-to-basket';
import { useCartStore } from '@/entities/cart';

const props = defineProps({
  bundles: {
    type: Array as PropType<BundleDto[]>,
    default: () => [],
  },
  productId: {
    type: String,
    default: '',
  },
  isProductPage: {
    type: Boolean,
    default: false,
  },
});

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const cartStore = useCartStore();
const checkoutStore = useCheckoutStore();

const modules = [Navigation];

const initializedSwiper = ref(false);
const isBundleIdLoading = ref<{ [key: string]: boolean }>({});
const swiperRef = ref<SwiperClass | null>(null);
const navigationProps = reactive<NavigationOptions>({
  nextEl: `.swiper-button-next-${props.productId}`,
  prevEl: `.swiper-button-prev-${props.productId}`,
});

const breakpoints = computed(() => {
  if (props.isProductPage) {
    return {
      320: {
        slidesPerView: 1,
      },
      400: {
        slidesPerView: 1.1,
      },
      768: {
        slidesPerView: 1.2,
      },
      1024: {
        slidesPerView: 2.4,
      },
    };
  }

  return {
    320: {
      slidesPerView: 1,
    },
    400: {
      slidesPerView: 1.1,
    },
    768: {
      slidesPerView: 1.33,
    },
    1024: {
      slidesPerView: 1.33,
    },
  };
});

onMounted(() => {
  initializedSwiper.value = true;
});

function onInitSwiper(swiper: SwiperClass) {
  swiperRef.value = swiper;
}

function getPrice(prices: CustomerProductPrice[] | undefined) {
  return prices?.[0].price ?? 0;
}

function getDiscountPrice(prices: CustomerProductPrice[] | undefined) {
  const price = prices?.[0];

  return price?.price !== price?.priceNoDiscount ? price?.priceNoDiscount : 0;
}

function getProductChipData(prices: CustomerProductPrice[] | undefined) {
  const price = prices?.[0];
  const percent =
    calcPercent(price?.priceNoDiscount || 0, price?.price || 0) * -1;

  return {
    percent,
  };
}

async function onReplaceItem(bundle: BundleDto) {
  try {
    isBundleIdLoading.value[bundle.id] = true;

    await checkoutApi.replaceItem({
      bundleId: bundle.id,
      productId: props.productId,
      quantity: 1,
    });

    await checkoutStore.fetchInitialState();
  } catch (error) {
    cartStore.errorHandler(error, {
      id: bundle.id,
      type: OrderItemType.BUNDLE,
      quantity: 1,
    });
    serverLog(error, true);
  } finally {
    isBundleIdLoading.value[bundle.id] = false;
  }
}

const { b } = useStyle('checkout-product-set');
</script>

<style scoped lang="scss">
$block: 'checkout-product-set';

.#{$block} {
  padding: 0 8px;

  &--is-product-page {
    width: 100%;

    @include small-desktop {
      width: calc(100% - 342px);
    }

    :deep(.ui-accordion__header) {
      @include tablet {
        pointer-events: none;
      }
    }
    :deep(.ui-accordion__header-icon) {
      @include tablet {
        display: none;
      }
    }
  }

  &__subtitle {
    @include fontBoldRegular;
    line-height: 24px;
    color: color('primary');
  }

  &__content {
    position: relative;
    height: fit-content;
    padding-bottom: 20px;
  }

  &__slide {
    width: 529px;
    padding: 16px;
    border-radius: 4px;
    display: flex;
    justify-content: space-between;
    gap: 24px;
    background: linear-gradient(90deg, #ecf4fa 0%, #def1ff 100%);
    flex-direction: column;

    @include tablet {
      flex-direction: row;
    }
  }

  &__bundle-title {
    @include fontRegular;
    line-height: 24px;
    color: color('mine-shaft');
    text-decoration: none;
    -webkit-line-clamp: 5;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;

    @include hover {
      color: color('secondary');
    }
  }

  &__bundle-img-link {
    display: flex;
    gap: 16px;
    text-decoration: none;
  }

  &__bundle-image {
    flex-shrink: 0;
  }

  &__replace-btn {
    // max-width: 140px;
    height: 32px;
    white-space: nowrap;
  }

  &__price-amount {
    display: flex;
    height: 100%;
    flex-direction: row;
    justify-content: space-between;
    gap: 20px;
    align-items: center;

    @include tablet {
      flex-direction: column;
      align-items: flex-start;
    }
  }

  :deep(.swiper-button-prev) {
    background-color: #fff;
    border-radius: 50%;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    width: 32px;
    height: 32px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    top: 50%;
    left: 0;
    transform: translate(-50%, -25%);
  }

  :deep(.swiper-button-next) {
    background-color: #fff;
    border-radius: 50%;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    width: 32px;
    height: 32px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    top: 50%;
    right: 0;
    transform: translate(50%, -25%);
  }

  :deep(.swiper-button-next::after) {
    font-size: 16px;
    color: color(primary);
  }

  :deep(.swiper-button-prev::after) {
    font-size: 16px;
    color: color(primary);
  }

  :deep(.ui-price--is-flexed) {
    flex-direction: column;
    align-items: normal;
  }

  :deep(.swiper-slide) {
    height: 192px;

    @include tablet {
      height: 140px;
    }
  }
}

:deep(.ui-accordion__body) {
  padding: 0 8px;
  overflow: visible;
}

.#{$block}--theme--366 {
  :deep(.product-chip__percent) {
    background: color('shamrock');
  }

  :deep(.ui-price__price--discount) {
    color: color('secondary') !important;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__bundle-title {
      @include fontCapture;
    }

    &__slide {
      background: linear-gradient(102.36deg, #e7f1fb 17.97%, #e0f6f2 100%);
    }
  }
}
</style>
