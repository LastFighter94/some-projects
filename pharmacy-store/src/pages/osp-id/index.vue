<template>
  <Breadcrumbs :list="page.breadcrumbs" include-home />
  <UiContainer>
    <div :class="b(true)">
      <div itemscope itemtype="http://schema.org/Product" :class="b('head')">
        <h1 :class="b('title')" itemprop="name">{{ getPageTitle }}</h1>

        <div
          itemprop="offers"
          itemscope
          itemtype="https://schema.org/AggregateOffer"
        >
          <meta itemprop="highPrice" :content="String(page.maxPrice)" />
          <meta itemprop="lowPrice" :content="String(page.minPrice)" />
          <meta itemprop="offerCount" :content="String(page.products.length)" />
          <meta content="RUR" itemprop="priceCurrency" />
        </div>

        <ul :class="b('osp-list')">
          <li
            v-for="(text, index) in description"
            :key="index"
            :class="b('osp-description')"
          >
            {{ text }}
          </li>
        </ul>
      </div>
      <UiTab
        :id="tabManager.id"
        :class="b('reel')"
        :variant="tabManager.variant"
        :options="tabManager.options.value"
        :default-active-tab="tabManager.defaultActiveTab"
        @on-toggle-item="tabManager.onToggleTab"
      />
      <div :class="b('content')">
        <div :class="b('products')">
          <ProductCardRow
            v-for="item in page.products"
            :key="item.id + item.title"
            :class="b('card')"
            v-bind="item"
            :is-desktop="true"
            :is-grid="false"
          >
            <template #body-footer>
              <AvailabilityPharmacy
                :product-id="item.id"
                :pickup-stores-count="item.pickupStoresCount"
                :ship-to-stores-count="item.shipToStoresCount"
                @open-map="onOpenMap(item.id, $event)"
              />
            </template>
          </ProductCardRow>

          <div :class="b('seo-text')">
            <div v-if="isDefaultTheme">
              Купить {{ page.title }} с доставкой до удобной для Вас аптеки, при
              оформлении заказа на сайте интернет-аптеки 36.6
            </div>
            <div v-if="page.productForm.length">
              <strong
                >{{ $t('product.ospPage.medicProducts') }}
                {{ getText }}:</strong
              >
              {{ page.productForm.join(', ') }}
            </div>
          </div>
        </div>

        <div :id="adContainerId" />

        <div
          v-if="page.analogues.length"
          :id="tabManager.section.analogues"
          :class="b('analog')"
        >
          <div :class="b('analog-head')">
            <h2 :class="b('analog-title')">
              {{ $t('product.ospPage.analogues') }} {{ page.title }}
            </h2>
            <span :class="b('analog-recommend')">
              {{ $t('product.ospPage.analogRecommend') }}
            </span>
          </div>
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
                :ship-to-stores-count="item.shipToStoresCount"
                :pickup-stores-count="item.pickupStoresCount"
                @open-map="onOpenMap(item.id, $event)"
              />
            </template>
          </ProductCardRow>
          <NuxtLink :to="linkToAllAnalogues" :class="b('more')">
            {{ $t('product.ospPage.allAnalogues') }}
            <UiIcon :name="IconName.ARROW_RIGHT" width="18" height="12" />
          </NuxtLink>
        </div>
        <div
          :id="tabManager.section.instruction"
          :class="b('instruction-section')"
          itemprop="description"
        >
          <InstructionForUse
            v-if="page.attributes.length || page.activeIngredients.length"
            :class="b('instruction-section-body')"
            :attributes="page.attributes"
            :active-ingredients="page.activeIngredients"
            :title="`${$t('product.ospPage.instruction')} ${page.title}`"
          />
          <DescriptionSources
            variant="osp"
            :class="b('instruction-section-source')"
          />
        </div>
        <MediaImageCarousel
          v-if="page.images.length"
          :id="tabManager.section.photo"
          :class="b('photo-section')"
          :title="`${$t('product.ospPage.photo')} ${page.title}`"
          :slides="page.images"
          :size="ProductImageSizes.L"
          :slides-per-view="2.5"
          :breakpoints="breakpoints"
          first-slide-item-prop="image"
          @slide-click="pageModal.images.action.open"
        />
        <MediaImageCarousel
          v-if="page.certificates.length"
          :id="tabManager.section.certificate"
          :class="b('certificate-section')"
          :title="`${$t('product.ospPage.certificate')} ${page.title}`"
          :slides="page.certificates"
          :size="ProductImageSizes.M"
          :slides-per-view="2.5"
          :breakpoints="breakpoints"
          @slide-click="pageModal.certificates.action.open"
        />
        <DescriptionBadge v-if="!isDefaultTheme" :class="b('doctor-section')" />
        <div :class="b('separator')" />
        <NuxtLazyHydrate when-visible>
          <OspMap
            :product-name="page.title"
            :product-ids="page.productsIds"
            :detailed-title="page.title"
            :min-price="String(page.minPrice)"
          />
        </NuxtLazyHydrate>
        <DescriptionBadge v-if="isDefaultTheme" />
        <OspIdQuestionsAnswers
          v-if="!isDefaultTheme"
          :product-name="page.title"
          :with-receipt="
            page.products.some(
              (product: ProductCardData) => product.recipeChip !== null,
            )
          "
          :product-forms="page.productForm"
          :manufactures="
            page.products.map(
              (product) => product.dataForAnalytics?.manufacturer || '',
            )
          "
        />
      </div>
    </div>
  </UiContainer>

  <ModalGallery
    v-if="page.images.length"
    :images="page.images"
    v-bind="pageModal.images.data"
    @swiper-init="pageModal.images.action.init"
    @close="pageModal.images.action.close"
  />
  <ModalGallery
    v-if="page.certificates.length"
    :images="page.certificates"
    v-bind="pageModal.certificates.data"
    @swiper-init="pageModal.certificates.action.init"
    @close="pageModal.certificates.action.close"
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
import {
  useRequestURL,
  useRoute,
  useRuntimeConfig,
  useSeoMeta,
} from 'nuxt/app';
import { OspIdQuestionsAnswers } from '@/features/osp-id/quetstions-answers';
import { useStyle } from '@/shared/lib/style';
import { CACHE_TIME, microMarkupConfig, seoConfig } from '@/shared/config';

import { UiContainer } from '@/shared/ui/blocks/container';
import { ProductCardData, ProductCardRow } from '@/features/product/card';
import { InstructionForUse } from '@/features/instruction-for-use';
import { MediaImageCarousel } from '@/features/media/image-carousel';

import usePage from './composables/use-page';
import useTab from './composables/use-tab';

import {
  ProductImageSizes,
  DescriptionSources,
  DescriptionBadge,
} from '@/entities/product';
import { ModalGallery, useModalMany } from '@/features/media/modal-gallery';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { routerPath } from '@/router';
import { Breadcrumbs } from '@/features/breadcrumbs';
import { UiTab } from '@/shared/ui/tab';
import { OspMap } from '@/pages/osp-id/components/map';
import getSeoFooterText from '@/entities/common/seoFooterData/composables/get-seo-footer-text';
import { useFooterSeoStore } from '@/features/footer/footer-seo-block/store';
import AvailabilityPharmacy from '@/features/product/list/components/availability-pharmacy/component.vue';
import { useProductsInStock } from '@/features/product/list';
import { serverLog } from '@/shared/lib/server-log.ts';
import { useCityStore } from '@/entities/city';

// useRouteCache((helper) => {
//   helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:osp-id']);
// });

const AvailableProductsMap = defineAsyncComponent(
  () => import('@/features/product/available-products-map/component.vue'),
);

const route = useRoute();
const pageUrl = useRequestURL();
const pageId: string = route.params.id as string;
const {
  public: { isDefaultTheme, adsOwnerId },
} = useRuntimeConfig();
const linkToAllAnalogues = routerPath.ospAnalogs(pageId);
const footerSeoStore = useFooterSeoStore();
const cityStore = useCityStore();

const adContainerId = isDefaultTheme
  ? 'adfox_173815911573449080'
  : 'adfox_173815917266089080';

const adsP1 = isDefaultTheme ? 'dfwvk' : 'dfwvm';
const adsP2 = 'ixfw';

const { showMap, currentPharmacies, isLoading, onOpenMap, onCloseMap } =
  useProductsInStock();

const { page, description, breakpoints, getPage } = usePage();
const pageModal = useModalMany([
  { key: 'images', size: ProductImageSizes.L },
  { key: 'certificates', size: ProductImageSizes.M },
] as const);
const tabManager = useTab(isDefaultTheme, page);

const getPageTitle = computed(() => {
  return `${page.title} ${!cityStore.isDefaultRegion ? `в ${cityStore.activeCityOrRegionDecName}` : ''}`;
});

const getText = computed(() => {
  return !isDefaultTheme ? page.title : null;
});

await useAsyncData('footerSeoData', () =>
  footerSeoStore.setData(getSeoFooterText()),
);
await getPage(pageId);

// onMounted(() => {
//   shopStore.getStoresQuantity(
//     Array.from(
//       new Set([
//         ...page.analogues.map((product) => product.id),
//         ...page.productsIds,
//       ]),
//     ),
//   );
// });

// useHead(
//   microMarkupConfig.ospPage(
//     page.title,
//     page.products,
//     page.minPrice,
//     page.maxPrice,
//   ),
// );

useSeoMeta(
  seoConfig.ospPage(pageUrl, page.title, page.minPrice, page.latinName),
);
const { b } = useStyle('osp-id');

onMounted(() => {
  console.log('page', page);

  // @ts-ignore
  if (window.yaContextCb) {
    // @ts-ignore
    window.yaContextCb.push(() => {
      console.log('AdFox Code Create Called', adsOwnerId, adsP1, adsP2);
      // @ts-ignore
      window.Ya.adfoxCode.create({
        ownerId: adsOwnerId,
        containerId: adContainerId,
        params: {
          p1: adsP1,
          p2: adsP2,
        },
      });
    });
  } else {
    serverLog('yaContextCb not initialized', true);
  }
});
</script>

<style scoped lang="scss">
$block: 'osp-id';

.#{$block} {
  &__head,
  &__seo-text,
  &__analog-head {
    padding: 0 16px;

    @include tablet {
      padding: 0;
    }
  }

  :deep(.ui-carousel .swiper) {
    padding-left: 16px;

    @include tablet {
      padding-left: 0;
    }
  }

  &__reel {
    background-color: color(white-light);
    padding-top: 10px;
  }

  &__osp-description {
    list-style-type: none;
    @include fontRegular;
  }

  &__content {
    display: flex;
    flex-direction: column;
  }

  &__card {
    border-bottom: 1px solid color(grey-whisper);

    &:last-of-type {
      border: none;
    }
  }

  &__more {
    display: flex;
    align-items: center;
    gap: 12px;
    color: color(primary);
    text-decoration: none;
    transition: 0.3s ease;

    @include hover {
      color: color(secondary);
    }
  }

  &__seo-text {
    display: flex;
    flex-direction: column;
  }
}

.#{$block}--theme--366 {
  max-width: 1092px;

  :deep(.ui-carousel__header) {
    @include fontRegularH3;
    padding: 0 16px;

    @include tablet {
      padding: 0;
    }
  }

  .#{$block} {
    &__head {
      margin-top: 16px;

      @include tablet {
        margin-top: 32px;
      }
    }

    &__title {
      color: color(mine-shaft);
      @include fontRegularH3;
      margin-bottom: 16px;

      @include tablet {
        margin-bottom: 24px;
      }
    }

    &__osp-list {
      color: color(mine-shaft);
      margin: 0 0 14px;
      padding: 16px 0;
      border-bottom: 1px solid color(grey-whisper);
      border-top: 1px solid color(grey-whisper);

      @include tablet {
        padding: 24px 0;
      }
    }

    &__content {
      gap: 16px;

      @include tablet {
        gap: 24px;
      }
    }

    &__card {
      padding: 24px 16px !important;

      @include tablet {
        padding: 24px 16px 20px 24px !important;
      }
    }

    &__analog-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-flow: row wrap;
      padding-bottom: 8px;

      @include tablet {
        gap: 24px;
        padding-bottom: 24px;
        border-bottom: 1px solid color(grey-whisper);
      }
    }

    &__analog-title {
      @include fontBoldH3;
    }

    &__analog-recommend {
      display: none;
      @include fontCapture;
      color: color(grey-dim);

      @include tablet {
        display: block;
      }
    }

    &__seo-text {
      margin-top: 16px;

      @include tablet {
        margin-top: 24px;
      }

      gap: 10px;
    }

    &__more {
      @include fontBoldRegular;
      padding: 13px 24px;

      @include tablet {
        padding: 13px 32px;
      }
    }

    &__instruction-section {
      padding: 0 8px;

      @include tablet {
        padding: 0;
      }
    }

    &__instruction-section-source {
      padding: 12px 8px;
    }
  }
}

.#{$block}--theme--gz {
  :deep(.ui-carousel__header) {
    @include fontH4;

    @include tablet {
      @include fontMedH2;
    }
  }

  .#{$block} {
    &__instruction-section-body :deep(.ui-accordion__header) {
      @include fontMedRegular;
      //padding: 16px 0 0;
    }

    &__instruction-section-body :deep(.ui-accordion__body) {
      //padding: 12px 0 0;
    }

    &__analog,
    &__instruction-section,
    &__photo-section,
    &__products,
    &__certificate-section {
      border: 1px solid color(grey-concrete);
    }

    &__photo-section,
    &__certificate-section {
      padding: 28px 0 28px 16px;

      @include tablet {
        padding: 28px 24px;
      }
    }

    &__analog-title {
      @include fontH4;
      line-height: normal;

      @include tablet {
        @include fontMedH3;
        line-height: normal;
      }
    }

    &__reel {
      padding-top: 0;
      left: 0;
      right: 0;
      border-left: 1px solid color(grey-concrete);
      border-right: 1px solid color(grey-concrete);
    }

    &__head {
      border: 1px solid color(grey-concrete);
      padding-bottom: 20px;

      @include tablet {
        margin-top: 28px;
        padding-bottom: 28px;
      }
    }

    &__title {
      @include fontMedH2;
      margin: 6px 0;

      @include tablet {
        margin: 14px 0;
        margin-left: 24px;
      }
    }

    &__osp-list {
      @include fontCapture;
      padding-left: 0;

      @include tablet {
        @include fontRegular;
        padding-top: 28px;
        padding-left: 24px;
        border-top: 1px solid color(grey-concrete);
      }
    }

    &__content {
      @include tablet {
        gap: 20px;
      }
    }

    &__seo-text {
      padding: 16px 20px;

      @include tablet {
        padding: 18px 24px;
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

    &__analog,
    &__products {
      padding: 16px;
      background-color: color(blue-gray-fon);

      @include tablet {
        padding: initial;
        background-color: initial;
      }
    }

    &__analog-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-flow: row wrap;
      padding: 12px 16px;
      border-bottom: 1px solid color(grey-concrete);

      @include tablet {
        gap: 10px;
        padding: 28px 24px;
      }
    }

    &__analog-recommend {
      @include fontCapture;
      color: color(grey-dim);

      @include tablet {
        display: block;
      }
    }

    &__more {
      @include fontMedRegular;
      padding: 13px;
      justify-content: center;

      @include tablet {
        padding: 20px 24px;
        justify-content: normal;
      }
    }

    &__instruction-section-body {
      padding: 4px 10px 8px;

      @include tablet {
        padding: 12px 16px 6px;
      }
    }

    &__instruction-section-source {
      padding: 0 18px 16px;

      @include tablet {
        padding: 0 24px 28px;
      }
    }

    &__doctor-section {
      margin-top: 16px;

      @include tablet {
        margin-top: 0;
      }
    }

    &__separator {
      width: 100%;
      height: 1px;
      background-color: color(grey-concrete);
      margin: 16px 0;
    }
  }
}
</style>
