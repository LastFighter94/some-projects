<template>
  <NuxtLazyHydrate>
    <Breadcrumbs
      v-if="page.breadcrumbs?.length"
      :list="page.breadcrumbs"
      :pre-breadcrumb="preBreadcrumb"
      include-home
    />
  </NuxtLazyHydrate>

  <NuxtLazyHydrate when-idle>
    <UiContainer>
      <div :class="b(true)">
        <div :class="b('sidebar')">
          <CatalogFilterMenu
            :filter="page.filters"
            :sub-categories="page.subsections"
            :class="b('filter')"
            @select-filter="filterHandler.setCheckbox"
            @change-range="filterHandler.setRange"
            @clear-all="filterHandler.clearAll"
          />

          <div
            v-if="adParams && adParams.containerId"
            :id="adParams.containerId"
          />

          <UtilityIntersectionObserver @intersect="fetchBanners">
            <BannerPicture v-if="banner" :class="b('banner')" :picture="banner">
              <template #default="{ img }">
                <div :class="b('block')">
                  <UiIcon
                    :name="IconName.EXCLAMATION"
                    width="16"
                    height="16"
                    :class="b('icon')"
                  />
                  <p :class="b('text')">{{ $t('bannerAd.shortTitle') }}</p>
                </div>
                <img :src="img" alt="" />
              </template>
            </BannerPicture>
          </UtilityIntersectionObserver>

          <CatalogFilterMenuMobile
            v-model="filterModal"
            :filter="page.filters"
            :total-products="page.totalProducts"
            :is-loading="isLoading"
            :class="b('filter-mobile')"
            @select-filter="filterHandler.setCheckbox"
            @change-range="filterHandler.setRange"
            @clear-all="filterHandler.clearAll"
          />
        </div>

        <div :class="b('content')">
          <h1 :class="b('content-title')">
            {{ getPageTitle }}
          </h1>

          <slot name="beforeList" />

          <CatalogList
            :products="page.products"
            :view-type="page.viewType"
            :pagination="page.pagination"
            :default-sort="page.sort"
            :is-loading="isLoading"
            @update-page="changePageNum"
            @update-view-type="changeViewType"
            @open-filter="filterModalAction.open"
            @update-sort="setSort"
          />

          <slot name="afterList" :page="page" />

          <UiContainer
            v-if="page.certificates?.length"
            only-mobile
            :class="b('docs')"
          >
            <MediaImageCarousel
              :title="$t('common.certificate')"
              :slides="page.certificates"
              :size="ProductImageSizes.M"
              @slide-click="certificateModal.action.open"
            />

            <DescriptionBadge :class="b('doctor-section')" />
          </UiContainer>
        </div>
      </div>

      <slot name="afterContent" />
    </UiContainer>

    <ModalGallery
      v-if="page.certificates?.length"
      :images="page.certificates"
      v-bind="certificateModal.data"
      @swiper-init="certificateModal.action.init"
      @close="certificateModal.action.close"
    />
  </NuxtLazyHydrate>
</template>

<script setup lang="ts">
import { onMounted, PropType, ref, watch } from 'vue';
import { useRoute, useAsyncData, useRuntimeConfig } from 'nuxt/app';
import { RouteLocationNormalizedLoaded, RouteRecordName } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useStyle } from '@/shared/lib/style';
import { CatalogFilterMenu } from '@/features/catalog/filter-menu';
import { UiContainer } from '@/shared/ui/blocks/container';
import { Breadcrumbs } from '@/features/breadcrumbs';
import { CatalogList } from '@/features/catalog/list';
import {
  CatalogPageData,
  getExtraForCatalogPage,
  useCatalogPage,
} from '@/entities/catalog';
import { CatalogFilterMenuMobile } from '@/features/catalog/filter-menu-mobile';
import { MediaImageCarousel } from '@/features/media/image-carousel';
import { ModalGallery, useModalOne } from '@/features/media/modal-gallery';
import { ProductImageSizes, DescriptionBadge } from '@/entities/product';
import getSeoFooterText from '@/entities/common/seoFooterData/composables/get-seo-footer-text';
import { useFooterSeoStore } from '@/features/footer/footer-seo-block/store';
import { BannerPicture } from '@/features/banner/picture';
import { bannerApi, BannerSection, BannerSlotCode } from '@/entities/banner';
import { UtilityIntersectionObserver } from '@/shared/ui/utility/intersection-observer';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { AdParams, CustomTitleFn } from '@/features/catalog/page';
import { useCityStore } from '@/entities/city';
import { getCatalogPageType, routerPath } from '@/router';
import { Breadcrumb } from '@/shared/ui/breadcrumbs';

const props = defineProps({
  titlePrefix: {
    type: String,
    default: '',
  },
  customTitleFn: {
    type: Function as PropType<CustomTitleFn>,
    default: undefined,
  },
  showProductsById: {
    type: Array as PropType<string[]>,
    default: () => [],
  },
  adParams: {
    type: Object as PropType<AdParams>,
    default: () => {},
  },
});

const emit = defineEmits<{ (e: 'initPage', page: CatalogPageData): void }>();

const nuxtApp = useNuxtApp();

const cityStore = useCityStore();

const { t } = useI18n();

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

const { b } = useStyle('catalog-page');
const route: RouteLocationNormalizedLoaded = useRoute();

const catalogPageName = getCatalogPageType(route.name as RouteRecordName);

const banner = ref<BannerSection>(null);

const {
  public: { adsOwnerId, adsP1, adsP2 },
} = useRuntimeConfig();
const filterModal = ref(false);
const filterModalAction = {
  open() {
    filterModal.value = true;
  },
  close() {
    filterModal.value = false;
  },
};

const getPageTitle = computed(() => {
  if (typeof props.customTitleFn === 'function') {
    return props.customTitleFn(page);
  }

  let titlePrefixManufacturer = '';
  if (isGzTheme && catalogPageName.isManufacturerPage) {
    titlePrefixManufacturer = 'Продукция от производителя';
  }

  if (isGzTheme && catalogPageName.isMnnPage) {
    if (cityStore.isDefaultRegion) {
      titlePrefixManufacturer = 'Препараты и лекарства с действующим веществом';
    } else {
      titlePrefixManufacturer = 'Лекарства, содержащие';
    }
  } else if (isDefaultTheme && catalogPageName.isMnnPage) {
    if (cityStore.isDefaultRegion) {
      titlePrefixManufacturer = 'Лекарства на основе';
    } else {
      titlePrefixManufacturer = 'Препараты с действующим веществом';
    }
  }

  if (isDefaultTheme && catalogPageName.isManufacturerPage) {
    if (!cityStore.isDefaultRegion) {
      titlePrefixManufacturer = 'Производитель';
    } else {
      titlePrefixManufacturer = 'Продукция';
    }
  }

  return `${titlePrefixManufacturer} ${page.seoH1 || page.title} ${!cityStore.isDefaultRegion ? `в ${cityStore.activeCityOrRegionDecName}` : ''}`.trim();
});

const preBreadcrumb = computed<Breadcrumb | null>(() => {
  let customBreadcrumb: Breadcrumb | null = null;

  if (catalogPageName.isMnnPage) {
    customBreadcrumb = {
      name: t('mnn.breadcrumb'),
      link: routerPath.mnn(),
    };
  }

  if (catalogPageName.isManufacturerPage) {
    customBreadcrumb = {
      name: t('manufacturer.breadcrumb'),
      link: routerPath.manufacturer(),
    };
  }

  return customBreadcrumb;
});

const certificateModal = useModalOne(ProductImageSizes.M);
const footerSeoStore = useFooterSeoStore();

const {
  watchHandler,
  changePageNum,
  changeViewType,
  setSort,
  isLoading,
  page,
  getPage,
  filterHandler,
  sendAnalyticsEvent,
} = useCatalogPage(route, getExtraForCatalogPage(props.showProductsById));

watch(() => route.query, watchHandler);

onMounted(() => {
  sendAnalyticsEvent();
});

async function fetchBanners() {
  const data = await bannerApi.getList({
    page: 1,
    size: 10,
    q: BannerSlotCode.CATEGORY_FILTER_SLOT,
  });

  if (data && data.list.length) {
    banner.value = data.list[0] || null;
  }
}

await useAsyncData('footerSeoData', () =>
  footerSeoStore.setData(getSeoFooterText()),
);

await getPage(nuxtApp);

emit('initPage', page);

onMounted(async () => {
  // @ts-ignore
  if (window.yaContextCb && props.adParams?.containerId) {
    // @ts-ignore
    window.yaContextCb.push(() => {
      console.log('AdFox Code Create Called', adsOwnerId, adsP1, adsP2);
      // @ts-ignore
      window.Ya.adfoxCode.create({
        ownerId: adsOwnerId,
        containerId: props.adParams.containerId,
        params: {
          p1: props.adParams.p1,
          p2: props.adParams.p2,
        },
      });
    });
  } else {
    console.error('yaContextCb not initialized');
  }
});
</script>

<style scoped lang="scss">
$block: 'catalog-page';

.#{$block} {
  display: flex;

  &__filter-mobile {
    @include desktop {
      display: none;
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    width: 100%;
    overflow: hidden;
  }

  &__block {
    position: absolute;
    left: 5px;
    bottom: 5px;
    display: flex;
    align-items: center;
    gap: 2px;
    padding: 2px 4px;
    border-radius: 2px;
    background: rgba(255, 255, 255, 0.8);
    cursor: pointer;
  }

  &__banner {
    display: none;

    @include desktop {
      position: relative;
      margin-top: 16px;
      display: flex;
    }
  }
}

.#{$block}--theme--366 {
  margin-top: 32px;

  @include desktop {
    gap: 35px;
  }

  .#{$block} {
    &__filter {
      display: none;
      width: 272px;
      min-width: 272px;

      @include desktop {
        display: flex;
      }
    }

    &__content-title {
      @include fontH1Mobile366;
      order: 1;
      padding: 0 16px;
      margin-bottom: 16px;

      @include tablet {
        @include fontH1;
        padding: 0;
        margin-bottom: 8px;
      }
    }

    &__docs {
      order: 7;
      margin-bottom: 40px;
    }
  }
}

.#{$block}--theme--gz {
  @include desktop {
    gap: 24px;
  }

  .#{$block} {
    &__sidebar {
      @include desktop {
        margin-bottom: 400px;
      }
    }

    &__filter {
      display: none;
      width: 282px;
      min-width: 282px;

      @include desktop {
        display: flex;
      }
    }

    &__content-title {
      @include fontH1MobileGz;
      margin-bottom: 16px;
      padding: 0 16px;

      @include tablet {
        @include fontMedH1Little;
        padding: 0;
        margin-bottom: 20px;
      }
    }

    &__doctor-section {
      max-width: 100%;
    }
  }
}
</style>
