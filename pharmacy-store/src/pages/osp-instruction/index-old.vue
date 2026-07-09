<template>
  <Breadcrumbs :list="page.breadcrumbs" include-home />
  <UiContainer>
    <div :class="b(true)">
      <div :class="b('text-content')">
        <div :class="b('title')">{{ pageTitle }}</div>
        <OspInstruction
          v-if="page.attributes.length || page.activeIngredients.length"
          :attributes="page.attributes"
          :active-ingredients="page.activeIngredients"
        />
        <DescriptionSources variant="osp" />
      </div>
      <div :class="b('products')">
        <ProductCardRow
          v-for="item in page.products"
          :key="item.id + item.title"
          :class="b('card')"
          v-bind="item"
          :is-desktop="true"
        />
      </div>
      <MediaImageCarousel
        v-if="page.images.length"
        :class="b('photo-section')"
        :title="`${$t('product.ospPage.photo')} ${page.title}`"
        :slides="page.images"
        :size="ProductImageSizes.L"
        :slides-per-view="2.5"
        :breakpoints="breakpoints"
        @slide-click="pageModal.images.action.open"
      />
      <MediaImageCarousel
        v-if="page.certificates.length"
        :class="b('certificate-section')"
        :title="$t('product.ospPage.certificate')"
        :slides="page.certificates"
        :size="ProductImageSizes.M"
        :slides-per-view="2.5"
        :breakpoints="breakpoints"
        @slide-click="pageModal.certificates.action.open"
      />
      <DescriptionBadge />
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
</template>

<script setup lang="ts">
import {
  useRequestURL,
  useRoute,
  useRuntimeConfig,
  useSeoMeta,
} from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { CACHE_TIME, seoConfig } from '@/shared/config';

import { UiContainer } from '@/shared/ui/blocks/container';
import { ProductCardRow } from '@/features/product/card';
import { OspInstruction } from './components/instruction';
import { MediaImageCarousel } from '@/features/media/image-carousel';

import {
  ProductImageSizes,
  DescriptionSources,
  DescriptionBadge,
} from '@/entities/product';
import { ModalGallery, useModalMany } from '@/features/media/modal-gallery';
import { Breadcrumbs } from '@/features/breadcrumbs';

import usePage from './composables/use-page';
import { routerPath } from '@/router';

// useRouteCache((helper) => {
//   helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:osp-instruction']);
// });

const pageUrl = useRequestURL();
const route = useRoute();

const pageId: string = route.params.id as string;
const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const { b } = useStyle('osp-instruction');
const { page, productTitle, pageTitle, breakpoints, getPage } =
  usePage(isDefaultTheme);
const pageModal = useModalMany([
  { key: 'images', size: ProductImageSizes.L },
  { key: 'certificates', size: ProductImageSizes.M },
] as const);

await getPage(pageId);

useSeoMeta(seoConfig.ospInstructionPage(pageUrl, productTitle.value));
</script>

<style scoped lang="scss">
$block: 'osp-instruction';

.#{$block} {
  margin-bottom: 40px;

  :deep(.ui-carousel .swiper) {
    padding-left: 16px;

    @include tablet {
      padding-left: 0;
    }
  }

  :deep(.ui-carousel__header) {
    @include fontH4;
    padding: 0 16px;

    @include tablet {
      @include fontRegularH3;
      padding: 0;
    }
  }

  &__text-content {
    padding: 0 16px;

    @include tablet {
      padding: 0;
    }
  }

  &__title {
    @include fontMedH3;
    margin: 20px 0;

    @include tablet {
      margin: 32px 0 24px;
    }
  }

  &__products {
    margin-top: 24px;
  }

  &__card {
    border-top: 1px solid color(grey-whisper);
  }

  &__photo-section,
  &__certificate-section {
    margin-top: 32px;

    @include tablet {
      margin-top: 44px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include tablet {
        @include fontMedH1;
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include tablet {
        @include fontMedH2;
      }
    }
  }
}
</style>
