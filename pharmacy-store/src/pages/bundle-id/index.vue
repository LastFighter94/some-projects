<template>
  <div class="main" :class="b(true)">
    <Breadcrumbs :list="page.breadcrumbs" include-home />
    <UiContainer>
      <UiTab
        v-if="isGz"
        :options="bundleTabOptions"
        :class="b('page-tab')"
        @on-toggle-item="onToggleTabItem"
      />
      <div :class="b('page', { main: true })">
        <div
          id="bundle-first-main-section"
          :class="b('main')"
          itemscope
          itemtype="http://schema.org/Product"
        >
          <ProductFirstSection
            :id="page.id"
            :ext-id="page.extId"
            :title="page.title"
            :url="page.url"
            :chips="page.chips"
            :bonuses="page.bonuses"
            :recipe-chip="page.recipeChip"
            :prices="filteredAllowedPrices"
            :slides="page.gallery"
            :options="page.productOptions"
            :attributes="page.attributes"
            :stocks="page.stocks"
            :description="page.description"
            :type="page.type"
            :allowed-prices="page.allowedPrices"
            :selected-price="page.selectedPrice"
            :stock="productsInStock"
            :bundle="page.products"
            :product-article="page.code"
            :ai-summary="page.aiSummary"
            :is-out-of-stock="isOutOfStock"
            :delivery-available="page.deliveryAvailable"
            @change-selected-price="handleChangePrice"
            @selected-slide="pageModal.gallery.action.open"
          />
        </div>

        <NuxtLazyHydrate v-if="!isOutOfStock" when-visible>
          <ProductMap
            v-if="!isOutOfStock"
            :product-name="page.title"
            :bundle-id="page.id"
            :selected-price="page.selectedPrice"
          />
        </NuxtLazyHydrate>

        <NuxtLazyHydrate when-visible>
          <BundlePageProducts :bundle-products="page.products" />
        </NuxtLazyHydrate>

        <UtilityIntersectionObserver
          v-if="
            recentlyViewedProducts.isLoading ||
            recentlyViewedProducts.data.length
          "
          @intersect="getRecentlyViewedProducts"
        >
          <NuxtLazyHydrate when-visible>
            <UiSkeleton
              v-if="recentlyViewedProducts.isLoading"
              height="418px"
            />

            <ProductSliderSection
              :title="$t('product.detailedPage.viewedProducts')"
              :border="!isDefaultTheme"
              v-bind="{
                ...recentlyViewedProducts,
                data: recentlyViewedProducts.data,
              }"
              hidden-chips
            />
          </NuxtLazyHydrate>
        </UtilityIntersectionObserver>
      </div>
    </UiContainer>
  </div>

  <ModalGallery
    v-if="page.certificates.length"
    :images="page.certificates"
    v-bind="pageModal.certificate.data"
    @swiper-init="pageModal.certificate.action.init"
    @close="pageModal.certificate.action.close"
  />
  <ModalGallery
    v-if="page.gallery.length"
    :images="page.gallery"
    v-bind="pageModal.gallery.data"
    @swiper-init="pageModal.gallery.action.init"
    @close="pageModal.gallery.action.close"
  />
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRequestURL, useRoute, useRuntimeConfig, useSeoMeta } from 'nuxt/app';
import { useRouter } from 'vue-router';
import { Breadcrumbs } from '@/features/breadcrumbs';
import { UiTab } from '@/shared/ui/tab';
import { UiContainer } from '@/shared/ui/blocks/container';
import { ProductFirstSection } from '@/pages/product-id/components/first-section';
import { useStyle } from '@/shared/lib/style';
import { THEME } from '@/shared/lib/theme';
import { ProductMap } from '@/pages/product-id/components/map';
import { CACHE_TIME, seoConfig } from '@/shared/config';
import { ModalGallery, useModalMany } from '@/features/media/modal-gallery';
import { ProductImageSizes } from '@/features/product/card/shared/image';
import BundlePageProducts from '@/features/bundle/bundle-page-products';
import useTabs from '@/pages/product-id/composables/use-tabs';
import { ProductOffer } from '@/pages/product-id/model';
import usePage from '@/pages/bundle-id/composables/use-page';
import useViewedProducts from '@/pages/product-id/composables/viewed-products';
import { UtilityIntersectionObserver } from '@/shared/ui/utility/intersection-observer';
import { ProductSliderSection } from '@/pages/product-id/components/slider-section';
import {
  CustomerProductPrice,
  ProductExpirationDate,
} from '@/entities/product';
import { useFooterSeoStore } from '@/features/footer/footer-seo-block/store';
import getSeoFooterText from '@/entities/common/seoFooterData/composables/get-seo-footer-text';
import { routerPath } from '@/router';
import { useShopStore } from '@/entities/stores/store.ts';
import { useFavoriteStore } from '@/entities/favorite/store';

useRouteCache((helper) => {
  helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:bundle-id']);
});

const {
  public: { theme, isDefaultTheme },
} = useRuntimeConfig();
const isGz = theme === THEME.GZ;
const pageUrl = useRequestURL();
const route = useRoute();
const footerSeoStore = useFooterSeoStore();
const router = useRouter();
const shopStore = useShopStore();
const favoriteStore = useFavoriteStore();

const pageId = route.params.id as string;

const pageModal = useModalMany([
  { key: 'certificate', size: ProductImageSizes.ORIGINAL },
  { key: 'gallery', size: ProductImageSizes.ORIGINAL },
] as const);

const productsInStock = computed(() => {
  let storesQuantity = 0;
  let storesQuantityPartner = 0;

  if (page.stores) {
    storesQuantity = page.stores?.nowInStores || 0;
    storesQuantityPartner = page.stores?.shipToStores || 0;
  }

  return {
    productCode: page.id,
    storesQuantity,
    storesQuantityPartner,
  };
});

const { page, getPage, handleChangePrice } = usePage();

const { bundleTabOptions, onToggleTabItem } = useTabs();

const requiredParams = {
  theme: theme as THEME,
  isDefaultTheme,
};

await useAsyncData('footerSeoData', () =>
  footerSeoStore.setData(getSeoFooterText()),
);

await getPage(pageId, theme as THEME);

useSeoMeta(
  seoConfig.productPage(
    pageUrl,
    page.seoTitle!,
    page.gallery.length ? page.gallery[0] : null,
    page.selectedPrice?.price,
    page?.code,
    page?.available,
    page?.seoDescription,
  ),
);

const canonicalHref = computed(() => {
  const path = routerPath.productId(page.products?.[0].product.url ?? '');

  const resolved = router.resolve(path);

  return resolved.href;
});

useHead({
  link: [{ rel: 'canonical', href: canonicalHref.value as string }],
});

const { recentlyViewedProducts, getRecentlyViewedProducts, addViewedProducts } =
  useViewedProducts({ ...requiredParams, pageId });

const { b } = useStyle('product-detail');

const isOutOfStock = computed(() => {
  return page.available === false;
});

const filteredAllowedPrices = computed<ProductOffer[]>(() => {
  const { allowedPrices, stocks } = page;

  return allowedPrices
    .map((item) => {
      const stock = stocks.find((stock) => stock.type === item.type);

      return {
        storesQty: stock?.storesQty,
        price: item.price,
        priceNoDiscount: (item as CustomerProductPrice).priceNoDiscount ?? 0,
        type: item.type,
        shelfLife: ProductExpirationDate[item.type],
      };
    })
    .filter((offer) => offer.storesQty);
});

function updateStoresQuantity(productIds: string[]) {
  shopStore.getStoresQuantity(productIds, true);
}

watch(
  () => favoriteStore.favoritePharmacy,
  () => {
    updateStoresQuantity([page.id]);
  },
  {
    once: true,
  },
);

onMounted(async () => {
  addViewedProducts();

  console.log('page', page);
});
</script>

<style scoped lang="scss">
$block: product-detail;
.#{$block} {
  &__page {
    display: flex;
    flex-direction: column;
  }

  &__page-tab {
    display: none;

    @include small-desktop {
      display: block;
      position: sticky;
      z-index: 20;
      background-color: white;
      top: 0;
    }
  }

  &__main {
    @include small-desktop {
      padding: 10px;
    }
  }

  &__content {
    @include small-desktop {
      display: flex;
      gap: 56px;
    }
  }

  &__content-block {
    width: 100%;
  }

  &__content-basket {
    width: 100%;
  }

  &__content-basket-price {
    display: none;

    @include small-desktop {
      display: block;
    }
  }

  &__content-price {
    @include small-desktop {
      display: none;
    }
  }

  &__articles {
    background-color: color(white-light);
    border-radius: 16px;

    @include small-desktop {
      padding: 40px 40px 60px;
    }
  }
}

.#{$block}--theme--366 {
  @include small-desktop {
    background-color: color(grey-wild-sand);
  }

  .#{$block}__main {
    @include small-tablet {
      padding: 24px 16px;
    }
    @include small-desktop {
      padding: 40px;
      border-radius: 16px;
      background: color(white-light);
    }
  }

  .#{$block} {
    &__page {
      gap: 32px;
    }

    &__page--main {
      padding-bottom: 32px;
    }

    &__main {
      width: 100%;
      padding-bottom: 32px;
      border-radius: 16px;

      @include small-tablet {
        border: 1px solid color(grey-concrete);
        box-shadow: 0 5px 15px 0 rgba(0, 0, 0, 0.08);
      }
    }

    &__content-basket {
      @include small-tablet {
        max-width: 302px;
      }
    }

    &__footer-seo-block {
      padding: 0 16px 30px;

      @include tablet {
        padding: 0 20px 30px;
      }
      @include small-desktop {
        padding: 0 40px 30px;
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block}__main {
    @include small-desktop {
      padding: 20px;
      border: 1px solid color(grey-whisper);
    }
  }

  .#{$block} {
    &__page {
      gap: 40px;
    }

    &__content-basket {
      @include small-tablet {
        padding: 24px 30px 32px 30px;
        border: 1px solid color(grey-concrete);
      }
    }

    &__footer-seo-block {
      margin: 20px 16px;

      @include tablet {
        margin: 0 0 32px;
      }
    }
  }
}
</style>
