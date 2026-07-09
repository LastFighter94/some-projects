<template>
  <Breadcrumbs :list="page.breadcrumbs" include-home />
  <UiContainer>
    <div :class="b(true)">
      <div :class="b('section')">
        <div :class="b('head')">
          <div :class="b('title-block')">
            <h1 :class="b('title')">{{ getTitle }}</h1>
            <span :class="b('recommend')">{{
              $t('common.recommendedTech')
            }}</span>
          </div>
          <p v-if="isDefaultTheme" :class="b('description')">
            {{ description }}
          </p>
        </div>
        <div v-if="page.analogues.length" :class="b('products')">
          <ProductCardRow
            v-for="item in page.analogues"
            :key="item.id + item.title"
            :class="b('card')"
            v-bind="item"
            :is-desktop="true"
          >
            <template #body-footer>
              <AvailabilityPharmacy
                :product-id="item.id"
                @open-map="onOpenMap(item.id, $event)"
              />
            </template>
          </ProductCardRow>
        </div>
      </div>

      <p
        v-if="!isDefaultTheme"
        :class="b('description')"
        v-html="description"
      />

      <MediaImageCarousel
        v-if="page.certificates.length"
        :title="$t('common.certificate')"
        :slides="page.certificates"
        :size="ProductImageSizes.M"
        :slides-per-view="2.5"
        :breakpoints="breakpoints"
        @slide-click="pageModal.action.open"
      />
    </div>

    <RelatedPurchases />
  </UiContainer>

  <ModalGallery
    v-if="page.certificates.length"
    :images="page.certificates"
    v-bind="pageModal.data"
    @swiper-init="pageModal.action.init"
    @close="pageModal.action.close"
  />
  <AvailableProductsMap
    v-if="showMap"
    :pharmacies="currentPharmacies"
    :is-loading="isLoading"
    @close="onCloseMap"
  />
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue';
import { useRequestURL, useRoute, useRuntimeConfig, useSeoMeta } from 'nuxt/app';
import { UiContainer } from '@/shared/ui/blocks/container';
import { ProductImageSizes } from '@/entities/product';
import { ProductCardRow } from '@/features/product/card';
import { MediaImageCarousel } from '@/features/media/image-carousel';
import { ModalGallery, useModalOne } from '@/features/media/modal-gallery';
import { THEME } from '@/shared/lib/theme';
import { useStyle } from '@/shared/lib/style.ts';
import usePage from './composables/use-page.ts';
import { seoConfig } from '@/shared/config';
import { Breadcrumbs } from '@/features/breadcrumbs';
import getSeoFooterText from '@/entities/common/seoFooterData/composables/get-seo-footer-text';
import { useFooterSeoStore } from '@/features/footer/footer-seo-block/store';
import AvailabilityPharmacy from '@/features/product/list/components/availability-pharmacy/component.vue';
import { useProductsInStock } from '@/features/product/list';
import { useShopStore } from '@/entities/stores/store.ts';
import { useCityStore } from '@/entities/city';
import { RelatedPurchases } from '@/pages/analog/components/related-purchases';

// useRouteCache((helper) => {
//   helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:analog']);
// });
const AvailableProductsMap = defineAsyncComponent(
  () => import('@/features/product/available-products-map/component.vue'),
);

const route = useRoute();
const pageRequestUrl = useRequestURL();
const pageUrl = route.params.id as string;
const {
  public: { theme, isDefaultTheme },
} = useRuntimeConfig();
const currentTheme = theme as THEME;
const footerSeoStore = useFooterSeoStore();
const shopStore = useShopStore();
const cityStore = useCityStore();

const { b } = useStyle('analogues');

const { showMap, currentPharmacies, isLoading, onOpenMap, onCloseMap } =
  useProductsInStock();

const pageModal = useModalOne(ProductImageSizes.M);
const { page, description, breakpoints, getPage } = usePage(isDefaultTheme);

const getTitle = computed(() => {
  return isDefaultTheme
    ? `${!cityStore.isDefaultRegion ? `Аналоги ${page.title} в ${cityStore.activeCityOrRegionDecName}` : `${page.title}: аналоги`}`
    : `Аналоги ${page.title} ${!cityStore.isDefaultRegion ? `в ${cityStore.activeCityOrRegionDecName}` : ''}`;
});

await useAsyncData('footerSeoData', () =>
  footerSeoStore.setData(getSeoFooterText()),
);

await getPage(pageUrl, currentTheme);

onMounted(() => {
  shopStore.getStoresQuantity(page.analogues.map((product) => product.id));
});
useSeoMeta(seoConfig.ospPageAnalog(pageRequestUrl, page.title, page.minPrice));
</script>

<style scoped lang="scss">
$block: analogues;

.#{$block} {
  display: flex;
  flex-direction: column;
  padding-bottom: 16px;

  &__head,
  :deep(.ui-carousel__header) {
    padding: 0 16px;

    @include tablet {
      padding: 0;
    }
  }

  &__card {
    border-bottom: 1px solid color(grey-whisper);

    &:last-of-type {
      border-bottom: none;
    }
  }
}

.#{$block}--theme--366 {
  gap: 16px;

  :deep(.ui-carousel__header) {
    @include fontBoldH3;
    margin-bottom: 20px;

    @include tablet {
      margin-bottom: 24px;
    }
  }

  :deep(.ui-carousel .swiper) {
    padding-left: 16px;

    @include tablet {
      padding-left: 0;
    }
  }

  .#{$block} {
    &__head {
      margin-top: 8px;

      @include tablet {
        margin-top: 32px;
        margin-bottom: 8px;
      }
    }

    &__title-block {
      display: flex;
      align-items: center;
      flex-flow: row wrap;
      justify-content: space-between;
      margin-bottom: 16px;

      @include tablet {
        margin-bottom: 12px;
        gap: 13px;
      }
    }

    &__title {
      @include fontRegularH3;
      color: color(mine-shaft);
    }

    &__recommend {
      @include fontCapture;
      color: color(grey-dim);
    }

    &__description {
      @include fontRegular;
      padding: 16px 0;
      border-top: 1px solid color(grey-whisper);
      border-bottom: 1px solid color(grey-whisper);

      @include tablet {
        padding: 13px 0;
      }
    }
  }
}

.#{$block}--theme--gz {
  gap: 20px;

  :deep(.ui-carousel__header) {
    @include fontH4;
  }

  .#{$block} {
    &__section {
      border: 1px solid color(grey-concrete);
    }

    &__title {
      @include fontH4;

      @include tablet {
        @include fontMedH2;
      }
    }

    &__card {
      background-color: color(white-light);
      margin-bottom: 16px;
      border-radius: 8px;
      border: 1px solid color(grey-whisper);

      @include tablet {
        background-color: initial;
        margin-bottom: initial;
        border-radius: initial;
        border: initial;

        &:not(:last-child) {
          border-bottom: 1px solid color(grey-whisper);
        }
      }
    }

    &__products {
      padding: 16px;
      background-color: color(blue-gray-fon);

      @include tablet {
        padding: initial;
        background-color: initial;
      }
    }

    &__title-block {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-flow: row wrap;
      padding: 12px 0;
      border-bottom: 1px solid color(grey-concrete);

      @include tablet {
        gap: 10px;
        padding: 28px 24px;
      }
    }

    &__recommend {
      @include fontCapture;
      color: color(grey-dim);
    }

    &__description {
      @include fontCapture;
      padding: 13px 16px;
      border-top: 1px solid color(grey-concrete);

      @include tablet {
        padding: 13px 20px;
        border-top: 0;
      }
    }
  }
}
</style>
