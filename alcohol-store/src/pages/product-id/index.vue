<template>
  <UiContainer>
    <div
      v-if="
        productStore.getProductData &&
        Object.keys(productStore.getProductData).length
      "
      :class="b()"
    >
      <div :class="b('top')">
        <div :class="b('share-block')">
          <p :class="b('heart')" @click="toggleVisibleAlert">
            <SvgIcon name="heart" :class="b('icon', { active })" /> В избранное
            <UiAlert
              v-if="isVisibleAlert"
              :class="b('alert')"
              text="Товар добавлен в избранное"
              icon
            />
          </p>
          <ShareButton @click="isModalOpened = true" />
          <ModalDialog v-model:show="isModalOpened">
            <template #content>
              <SocialShareModal
                :social-images="socialImagesData"
                title="Поделиться товаром"
              />
            </template>
          </ModalDialog>
        </div>
      </div>
      <p :class="b('title-mobile')">
        {{ productStore.getProductData?.name }}
      </p>

      <div :class="b('product-main')">
        <div :class="b('left')">
          <ProductSlider />
        </div>
        <div :class="b('center')">
          <h1 :class="b('title-desktop')">
            {{ productStore.getProductData?.name }}
          </h1>

          <div :class="b('action')">
            <ProductAction />
            <div :class="b('scores')">
              <p
                v-for="score in scoresData"
                :key="score.id"
                :class="b('label')"
              >
                {{ score.label }}
              </p>
            </div>
          </div>
          <ProductIdOptions />
          <ProductMainInfo :items="specificationsData" />
        </div>

        <div :class="b('right')">
          <template v-if="hasInStock">
            <ProductPurchaseBlock />
            <ProductPriceCompare />
          </template>

          <template v-else>
            <ProductPurchaseBlock :stock="false" />
            <ProductChooseReplacement />
          </template>
        </div>
      </div>
      <ProductAction class="mobile" />
      <ProductMobileSlide
        class="mobile"
        :gallery="dataGalleryData"
        :autoplay-delay="4000"
        autoplay
      />
      <ProductIdOptions class="mobile" />
      <ProductMainInfo
        class="mobile"
        footer-title="О товаре"
        :items="specificationsData"
        icon
      />

      <template v-if="hasInStock">
        <ProductPurchaseBlock class="mobile" />
        <ProductPriceCompare class="mobile" />
      </template>

      <template v-else>
        <ProductPurchaseBlock :stock="false" class="mobile" />
        <ProductChooseReplacement class="mobile" />
      </template>

      <div :class="b('product-info')">
        <h1 :class="b('product-info-title')">О товаре</h1>
        <div :class="b('product-info-wrapper')">
          <div :class="b('product-info-left')">
            <ProductDetails
              :items="specificationsData"
              show-all-label="Показать все"
            />
          </div>
          <div :class="b('product-info-right')">
            <ProductAbout :items="AttributesData" />
          </div>
        </div>
      </div>

      <ProductAbout id="product-about" class="mobile" :items="AttributesData" />
      <ProductDetails :items="specificationsData" class="mobile" />
      <ProductsBlock
        v-if="productStore.getRecommendedProductsData?.analogues.length"
        :id="1"
        :class="b('similar')"
        :name="'Похожие товары'"
        :products="productStore.getRecommendedProductsData?.analogues || []"
        class="desktop"
      />

      <ProductCustomerReviews :count="9" />
      <ProductMapSection
        :markers="productStore.getStoresData?.stores || []"
        :map-stores-info="productStore.getStoresData?.stores || []"
        :class="b('product-section')"
      />

      <ProductsBlock
        v-if="productStore.getRecommendedProductsData?.recommended.length"
        :id="2"
        :class="b('recommended')"
        :name="'Рекомендуем'"
        :products="productStore.getRecommendedProductsData?.recommended || []"
      />

      <ProductsBlock
        v-if="productStore.getRecentlyProductsData.length"
        :id="3"
        :class="b('recently-watched')"
        :name="'Вы недавно смотрели'"
        :products="productStore.getRecentlyProductsData || []"
      />

      <EventsBlock />
    </div>
    <MobileFixedPriceBlock v-if="!isModalOpened">
      <template #content>
        <MobilePriceBlock />
      </template>
    </MobileFixedPriceBlock>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useAsyncData } from 'nuxt/app';
import { useRoute } from 'vue-router';
import { UiContainer } from '~/shared/ui/blocks/container';
import { SvgIcon } from '~/shared/ui/svg';
import { UiAlert } from '~/shared/ui/alert';
import { ProductSlider } from '~/pages/product-id/components/slide';
import { ProductAction } from '~/pages/product-id/components/action';
import { ProductIdOptions } from '~/pages/product-id/components/options';
import { ProductMainInfo } from '~/pages/product-id/components/main-info';
import { ProductPurchaseBlock } from '~/pages/product-id/components/purchase-block';
import { ProductPriceCompare } from '~/pages/product-id/components/price-compare';
import { ProductMobileSlide } from '~/features/mobile-slide';
import { ProductDetails } from '~/pages/product-id/components/details';
import { ProductAbout } from '~/pages/product-id/components/about';
import { ProductCustomerReviews } from '~/pages/product-id/components/customer-reviews';
import { ProductMapSection } from '~/pages/product-id/components/map-section';
import { EventsBlock } from '~/features/events-block';
import { ProductChooseReplacement } from '~/pages/product-id/components/choose-replacement';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { SocialShareModal } from '~/features/social-share-modal';
import { ShareButton } from '~/features/share-button';
import { ProductsBlock } from '~/features/products-block';
import { MobilePriceBlock } from '~/pages/product-id/components/mobile-price-block';
import { MobileFixedPriceBlock } from '~/features/mobile-fixed-price-block';
import {
  scoresData,
  dataGalleryData,
  socialImagesData,
} from '~/pages/product-id/components/model';
import { useStyle } from '~/shared/lib/style';
import { useProductStore } from '~/entities/product/store.ts';

const productStore = useProductStore();
const isModalOpened = ref(false);
const isVisibleAlert = ref(false);
const active = ref(false);

const AttributesData = computed(() => {
  const attrs = productStore.getProductData?.attributes;
  if (!Array.isArray(attrs)) return [];
  return attrs.filter((attr) => attr.code?.startsWith('note'));
});

const specificationsData = computed(() => {
  const attrs = productStore.getProductData?.attributes;
  if (!Array.isArray(attrs)) return [];
  return attrs.filter((attr) => attr.code && !attr.code.startsWith('note'));
});

const hasInStock = computed(() => {
  return productStore.getProductData?.stocks?.length;
});

const route = useRoute();

async function fetchProductById() {
  const productId = route.params.id as string;
  if (productId) {
    productStore.clearProductData();
    await productStore.getProductById(productId);
  }
}

function fetchStores() {
  const productId = productStore.getProductData?.id;
  if (productId) {
    productStore.getStores([productId]);
  }
}

function fetchAnalogsByProductId() {
  const productId = productStore.getProductData?.id;
  if (productId) {
    productStore.analogsByProductId(productId);
  }
}

function fetchRecentlyProductsByUrls() {
  const productUrl = productStore.getProductData?.url;
  if (productUrl) {
    productStore.getRecentlyProductsByUrls([productUrl]);
  }
}

watch(
  () => route.params.id,
  async (newId) => {
    if (newId) {
      await fetchProductById();
      fetchStores();
      fetchAnalogsByProductId();
      fetchRecentlyProductsByUrls();
    }
  },
);

await useAsyncData('initProductIdData', async () => {
  await fetchProductById();
  fetchStores();
  fetchAnalogsByProductId();
  fetchRecentlyProductsByUrls();
});

function toggleVisibleAlert() {
  isVisibleAlert.value = true;
  active.value = !active.value;
  setTimeout(() => {
    isVisibleAlert.value = false;
  }, 2000);
}

const { b } = useStyle('product-id');
</script>

<style scoped lang="scss">
$block: 'product-id';

.#{$block} {
  &__product-section {
    margin-top: 32px;

    @include tablet {
      margin-top: 80px;
    }
  }

  &__top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 40px;
  }

  &__breadcrumbs {
    margin-top: 14px;
    @include tablet {
      margin-top: 43px;
    }
  }

  &__share-block {
    display: none;
    @include tablet {
      display: flex;
      gap: 16px;
    }
  }

  &__heart {
    position: relative;
    display: flex;
    align-items: center;
    gap: 4px;
    color: color(amethyst-purple);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
    transition: color 0.2s;

    @include hover {
      color: color(bluebell);
    }
  }

  &__title-mobile {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include tablet {
      display: none;
    }
  }

  &__icon {
    fill: none;
    transition: fill 0.2s;
    display: flex;
    gap: 4px;

    &--active {
      fill: color(amethyst-purple);
    }
  }

  &__alert {
    position: absolute;
    top: -15px;
    left: 15px;
    z-index: 1000;
  }

  &__product-main {
    display: none;
    gap: 40px;

    @include tablet {
      display: flex;
    }
  }

  &__title-desktop {
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__action {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  &__scores {
    margin-top: 12px;
    display: flex;
    gap: 8px;
  }

  &__label {
    padding: 4px;
    width: max-content;
    border-radius: 4px;
    background-color: color(soft-grey);
    color: color(dark-violet);
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;
  }

  &__product-info {
    display: none;

    @include tablet {
      margin-top: 80px;
      display: block;
    }
    &-title {
      color: color(dark-violet);
      font-size: 36px;
      font-weight: 700;
      line-height: 130%;
    }

    &-wrapper {
      display: flex;
      gap: 80px;
    }

    &-left {
      max-width: 725px;
    }
  }

  &__recently-watched,
  &__recommended,
  &__similar {
    margin-top: 40px;

    @include small-desktop {
      margin-top: 80px;
    }
  }
}

.mobile {
  @include tablet {
    display: none;
  }
}

.desktop {
  display: none;

  @include tablet {
    display: inherit;
  }
}
</style>
