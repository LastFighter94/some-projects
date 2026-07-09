<template>
  <div class="main" :class="b(true)">
    <Breadcrumbs :list="page.breadcrumbs" include-home />
    <UiContainer>
      <UiTab
        v-if="isGz"
        :options="tabOptions"
        :class="b('page-tab')"
        @on-toggle-item="onToggleTabItem"
      />

      <div
        :class="b('page', { main: true })"
        itemscope
        itemtype="http://schema.org/Product"
      >
        <div>
          <div id="product-first-main-section" :class="b('main')">
            <ProductFirstSection
              :id="page.id"
              :important-product-id="importantProduct?.productId"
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
              :allowed-prices="page.allowedPrices"
              :selected-price="page.selectedPrice"
              :stock="productsInStock"
              :product-article="page.code"
              :is-out-of-stock="isOutOfStock"
              :delivery-available="page.deliveryAvailable"
              :type="page.type"
              :ai-summary="page.aiSummary"
              @change-selected-price="handleChangePrice"
              @selected-slide="pageModal.gallery.action.open"
            />

            <UiSkeleton v-if="isBundleLoading" height="220px" />

            <ProductsBundleSwiper
              v-else-if="bundles?.length"
              :bundles="bundles"
              :product-id="page.id"
              is-product-page
            />
          </div>
        </div>

        <NuxtLazyHydrate when-visible>
          <HydrationObserver
            v-if="!isDefaultTheme"
            id="product-analogues"
            :init="relatedProductsHandler.getAnalogs"
          >
            <template #default="{ data = [] } = {}">
              <ProductSliderSection
                v-if="data?.length"
                id="product-analogues-slider"
                :class="b('page')"
                :title="relatedProducts.common.analogues.info.title"
                :more-link="relatedProducts.common.analogues.info.link"
                :more-text="relatedProducts.common.analogues.info.linkText"
                :footer-text="$t('product.detailedPage.noteToAnaloguesSection')"
                v-bind="relatedProducts.common.analogues"
                :data="data"
                hidden-chips
                warning
              />
            </template>
          </HydrationObserver>
        </NuxtLazyHydrate>

        <NuxtLazyHydrate v-if="!isOutOfStock" when-visible>
          <ProductMap
            v-if="!isOutOfStock"
            :product-name="page.title"
            :product-id="page.id"
            :selected-price="page.selectedPrice"
          />
        </NuxtLazyHydrate>

        <NuxtLazyHydrate when-visible>
          <HydrationObserver
            id="product-related-products"
            height="620px"
            :init="relatedProductsHandler.getCommon"
          >
            <template
              #default="{ data = { analogues: [], recommended: [] } } = {}"
            >
              <div :class="b('page')">
                <template v-if="isDefaultTheme">
                  <ProductSliderSection
                    v-if="data?.analogues?.length"
                    id="product-related-products-slider"
                    :title="relatedProducts.common.analogues.info.title"
                    :more-link="relatedProducts.common.analogues.info.link"
                    :more-text="relatedProducts.common.analogues.info.linkText"
                    :footer-text="
                      $t('product.detailedPage.noteToAnaloguesSection')
                    "
                    v-bind="relatedProducts.common.analogues"
                    :data="data.analogues"
                    warning
                  />
                </template>
                <ProductSliderSection
                  v-if="data?.recommended?.length"
                  :title="relatedProducts.common.recommended.info.title"
                  v-bind="relatedProducts.common.recommended"
                  :data="data.recommended"
                  hidden-chips
                />
              </div>
            </template>
          </HydrationObserver>
        </NuxtLazyHydrate>

        <NuxtLazyHydrate when-visible>
          <DescriptionSection
            :data="page.attributes"
            :info="page.description"
            :short-product="shortProductCard"
            :certificates="page.certificates"
            :useful-info="page.usefulInfo"
            :active-ingredient="page.activeIngredient"
            :osp-breadcrumb="page.ospBreadcrumb"
            :short-title="page.shortTitle"
            :seo-facets="page.seoFacets"
            :barcodes="page.barcodes"
            :bonuses="page.bonuses"
            @open-certificate="pageModal.certificate.action.open"
          />
        </NuxtLazyHydrate>

        <NuxtLazyHydrate when-visible>
          <HydrationObserver
            v-if="isDefaultTheme"
            id="product-release-form"
            height="418px"
            :init="relatedProductsHandler.getByReleaseForm"
          >
            <template #default="{ data = [] } = {}">
              <ProductRowSection
                v-if="data?.length"
                :class="b('page')"
                :title="relatedProducts.releaseForm.info.title"
                :more-link="relatedProducts.releaseForm.info.link"
                :more-text="relatedProducts.releaseForm.info.linkText"
                :data="data"
                show-count
                @open-map="onOpenMap"
              />
            </template>
          </HydrationObserver>
        </NuxtLazyHydrate>

        <NuxtLazyHydrate when-visible>
          <HydrationObserver
            v-if="isDefaultTheme"
            id="product-active-substance"
            height="418px"
            :init="
              () => relatedProductsHandler.getByActiveSubstance(page.attributes)
            "
          >
            <template #default="{ data = [] } = {}">
              <ProductRowSection
                v-if="data?.length"
                :class="b('page')"
                :title="relatedProducts.activeSubstance.info.title"
                :data="data"
                @open-map="onOpenMap"
              />
            </template>
          </HydrationObserver>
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

        <NuxtLazyHydrate when-visible>
          <HydrationObserver
            v-if="!isGz"
            id="product-articles"
            height="418px"
            :init="initArticle"
          >
            <template #default="{ data = [] } = {}">
              <ArticlesSlider
                v-if="data?.length"
                :class="b('articles')"
                :articles="data"
              />
            </template>
          </HydrationObserver>
        </NuxtLazyHydrate>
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
  <AvailableProductsMap
    v-if="showMap"
    :pharmacies="currentPharmacies"
    :is-loading="isLoading"
    @close="onCloseMap"
  />
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, onMounted } from 'vue';
import {
  useRequestURL,
  useRoute,
  useRuntimeConfig,
  useSeoMeta,
} from 'nuxt/app';
import { Breadcrumbs } from '@/features/breadcrumbs';
import { UiTab } from '@/shared/ui/tab';
import { UiContainer } from '@/shared/ui/blocks/container';
import { ProductFirstSection } from './components/first-section';
import { useStyle } from '@/shared/lib/style';
import { THEME } from '@/shared/lib/theme';
import { ProductSliderSection } from './components/slider-section';
import { ProductRowSection } from './components/row-section';
import { DescriptionSection } from './components/description-section';
import { HydrationObserver } from '@/features/hydration-observer';
import { ProductMap } from '@/pages/product-id/components/map';
import { CACHE_TIME, seoConfig } from '@/shared/config';
import { ModalGallery, useModalMany } from '@/features/media/modal-gallery';
import { ProductImageSizes } from '@/features/product/card/shared/image';
import usePage, { getImportantProduct } from './composables/use-page';
import useRelatedProducts from './composables/use-related-products';
import useViewedProducts from './composables/viewed-products';
import useTabs from './composables/use-tabs';
import { useFooterSeoStore } from '@/features/footer/footer-seo-block/store';
import getSeoFooterText from '@/entities/common/seoFooterData/composables/get-seo-footer-text';
import { useMindbox } from '@/shared/services/mindbox.ts';
import { useShopStore } from '@/entities/stores/store.ts';
import { useProductsInStock } from '@/features/product/list';
import { UtilityIntersectionObserver } from '@/shared/ui/utility/intersection-observer';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { ArticlesSlider } from '@/features/articles/slider';
import { useArticlesSlider } from '@/features/articles/slider/composables/use-articles-slider';
import { gtmEvent } from '@/features/analytics/gtm';
import { IImportantProduct } from '@/entities/user/model';
import { useUserStore } from '@/entities/user';
import { ProductOffer } from '@/pages/product-id/model';
import {
  CustomerProductPrice,
  ProductExpirationDate,
  productApi,
} from '@/entities/product';
import ProductsBundleSwiper from '@/features/bundle/products-bundle-swiper';
import { BundleDto } from '@/entities/product/model/bundle';

useRouteCache((helper) => {
  helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:product-id']);
});

const AvailableProductsMap = defineAsyncComponent(
  () => import('@/features/product/available-products-map/component.vue'),
);

const nuxtApp = useNuxtApp();
const {
  public: { isDefaultTheme, theme },
} = useRuntimeConfig();
const isGz = theme === THEME.GZ;
const route = useRoute();
const mindbox = useMindbox();
const pageUrl = useRequestURL();
const footerSeoStore = useFooterSeoStore();
const shopStore = useShopStore();

const isBundleLoading = ref(false);
const bundles = ref<BundleDto[] | undefined>();

const importantProduct = ref<null | IImportantProduct>(null);
const pageId = route.params.id as string;
const requiredParams = {
  theme: theme as THEME,
  isDefaultTheme,
};
const pageModal = useModalMany([
  { key: 'certificate', size: ProductImageSizes.ORIGINAL },
  { key: 'gallery', size: ProductImageSizes.ORIGINAL },
] as const);
const productsInStock = computed(() =>
  shopStore.storesQuantity.find((item) => item.productCode === page.id),
);

const userStore = useUserStore();

const { showMap, currentPharmacies, isLoading, onOpenMap, onCloseMap } =
  useProductsInStock();

const { page, shortProductCard, getPage, handleChangePrice } = usePage();

const { recentlyViewedProducts, getRecentlyViewedProducts, addViewedProducts } =
  useViewedProducts({ ...requiredParams, pageId });

const { tabOptions, onToggleTabItem } = useTabs();

const { initArticle } = useArticlesSlider();

await useAsyncData('footerSeoData', () =>
  footerSeoStore.setData(getSeoFooterText()),
);
await getPage(nuxtApp, pageId, theme as THEME);

const { relatedProducts, relatedProductsHandler } = useRelatedProducts({
  ...requiredParams,
  page,
});

function updateStoresQuantity(productIds: string[]) {
  shopStore.getStoresQuantity(productIds);
}

async function fetchBundles() {
  try {
    isBundleLoading.value = true;

    const productWithBundles = await productApi.getBundlesByProductIds({
      ids: [page.id],
    });

    bundles.value = productWithBundles?.[page.id];
  } catch (error) {
    console.log(error);
  } finally {
    isBundleLoading.value = false;
  }
}

onMounted(async () => {
  fetchBundles();

  addViewedProducts();

  console.log('page', page);

  if (page.code) {
    const price = page.selectedPrice?.price;
    mindbox.viewProduct(page.code, price);
  }

  if (page.id) {
    updateStoresQuantity([page.id]);
  }

  gtmEvent.productDetailPage(page, filteredAllowedPrices.value);

  await userStore.waitInitializeUserData();

  if (userStore.isAuthorized) {
    importantProduct.value = await getImportantProduct();
  }
});

useSeoMeta(
  seoConfig.productPage(
    pageUrl,
    page.title,
    page.gallery.length ? page.gallery[0] : null,
    page.selectedPrice?.price,
    page?.code,
    page?.available,
  ),
);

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
      top: 80px;
      z-index: 20;
      background-color: white;
    }

    @include desktop {
      top: 88px;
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
