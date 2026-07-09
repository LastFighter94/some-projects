<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer :class="b(true)">
    <div :class="b('header-banner')">
      <img :class="b('banner-img')" :src="HeaderBanner" alt="" />
      <img :class="b('banner-img-mobile')" :src="HeaderBannerMobile" alt="" />

      <div :class="b('text-block')">
        <h1 :class="b('banner-title')">Линзы</h1>
        <p :class="b('banner-desc')">
          по выгодным ценам напрямую от производителей
        </p>
      </div>
    </div>

    <div v-if="brand.length" :class="b('banner-section')">
      <h2 :class="b('sub-title')">Бренды</h2>
      <BrandsBanners hide-title :brand="brand" />
    </div>

    <div
      v-if="!isLoading && kontaktnyeLinziPopularProducts?.length"
      :class="b('banner-section')"
    >
      <h2 :class="b('products-sub-title')">Популярные товары</h2>

      <div :class="b('cards')">
        <ProductCardSmallTile
          v-for="(slide, i) in hidePopular
            ? kontaktnyeLinziPopularProducts.slice(0, 4)
            : kontaktnyeLinziPopularProducts"
          :key="slide.title + i"
          :class="b('card')"
          v-bind="{
            ...slide,
            isCheckoutRecommended: true,
            withSeparator: true,
          }"
        />
      </div>

      <FormButton
        :class="b('button-show-more')"
        :style-type="ButtonStyle.SECONDARY"
        @click="showMore('popular')"
      >
        {{ hidePopular ? 'Показать еще' : 'Скрыть' }}
      </FormButton>

      <div :class="b('cards-swiper')">
        <ProductSwiper
          :products="kontaktnyeLinziPopularProducts as ProductCardData[]"
          navigation-props
        />
      </div>
    </div>

    <div v-if="brand.length" :class="b('banner-section')">
      <h2 :class="b('sub-title')">Период ношения линз</h2>
      <div :class="b('periods')">
        <NuxtLink
          :to="routerPath.categoryId({ id: 'odnodnevnye-kontaktnye-linzy' })"
        >
          <img :class="b('period-img')" :src="OneDayPeriodBanner" alt="" />
        </NuxtLink>

        <NuxtLink
          :to="
            routerPath.categoryId({ id: 'kontaktnye-linzy-planovoj-zameny' })
          "
        >
          <img :class="b('period-img')" :src="PlanPeriodBanner" alt="" />
        </NuxtLink>
      </div>
    </div>

    <div v-if="diopters?.values" :class="b('banner-section')">
      <h2 :class="b('sub-title')">Диоптрии</h2>
      <DioptersSwiper :diopters="diopters" />
    </div>

    <div
      v-if="!isLoading && kontaktnyeLinziSolutionsProducts?.length"
      :class="b('banner-section')"
    >
      <h2 :class="b('products-sub-title')">Растворы для Линз</h2>
      <div :class="b('cards')">
        <ProductCardSmallTile
          v-for="(slide, i) in hideSolutions
            ? kontaktnyeLinziSolutionsProducts.slice(0, 4)
            : kontaktnyeLinziSolutionsProducts"
          :key="slide.title + i"
          :class="b('card')"
          v-bind="{
            ...slide,
            isCheckoutRecommended: true,
            withSeparator: true,
          }"
        />
      </div>

      <FormButton
        :class="b('button-show-more')"
        :style-type="ButtonStyle.SECONDARY"
        @click="showMore('solutions')"
      >
        {{ hideSolutions ? 'Показать еще' : 'Скрыть' }}
      </FormButton>

      <div :class="b('cards-swiper')">
        <ProductSwiper
          :products="kontaktnyeLinziSolutionsProducts as ProductCardData[]"
          navigation-props
        />
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { useAsyncData, useRequestURL } from 'nuxt/app';
import { onMounted, ref } from 'vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { useStyle } from '@/shared/lib/style';
import HeaderBanner from '@/public/kontaktnye-linzi/header-banner.png';
import HeaderBannerMobile from '@/public/kontaktnye-linzi/header-banner-mobile.png';
import OneDayPeriodBanner from '@/public/kontaktnye-linzi/one-day-period.png';
import PlanPeriodBanner from '@/public/kontaktnye-linzi/plan-period.png';
import { BrandsBanners } from '@/features/brands-banners';
import { bannerApi, BannerFromServer, BannerSlotCode } from '@/entities/banner';
import { ProductCardData, ProductCardSmallTile } from '@/features/product/card';
import { ProductSwiper } from '@/features/product/products-swiper';
import useBrandProducts from '@/entities/brand-products/composables/useBrandProducts';
import { ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { Attribute, catalogApi, FacetDto } from '@/entities/catalog';
import { serverLog } from '@/shared/lib/server-log';
import { DioptersSwiper } from '@/pages/kontaktnye-linzi/components/diopters-swiper';
import { seoConfig } from '@/shared/config';

const cityStore = useCityStore();
const pageUrl = useRequestURL();
const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: 'Контактные линзы' },
];

const brand = ref<BannerFromServer[]>([]);
const hidePopular = ref(true);
const hideSolutions = ref(true);
const diopters = ref<Attribute | null>(null);

const {
  fetchKontaktnyeLinziProducts,
  isLoading,
  kontaktnyeLinziPopularProducts,
  kontaktnyeLinziSolutionsProducts,
} = useBrandProducts();

async function initBrand() {
  const { data } = await useAsyncData('getManufactureListForMainPage', () =>
    bannerApi.getList({
      page: 1,
      size: 30,
      q: BannerSlotCode.KONTAKTNYE_LINZI_SLOT,
    }),
  );

  const serverData = data.value;

  if (serverData?.list.length) {
    brand.value = serverData.list;
  }
}

function showMore(type: string) {
  switch (type) {
    case 'popular':
      hidePopular.value = !hidePopular.value;
      break;
    case 'solutions':
      hideSolutions.value = !hideSolutions.value;
      break;
    default:
      break;
  }
}

async function getDiopters() {
  try {
    const { sourceData } = await catalogApi.getCatalogPage(
      'catalogByCategory',
      {
        page: 1,
        size: 28,
        filters: { category: 'kontaktnye-linzi' },
      },
    );
    const facets = sourceData?.data?.facets;
    const stringFacet = facets?.find(
      (facet: FacetDto) => facet.type === 'STRING',
    );

    if (stringFacet?.attributes) {
      const foundAttribute = stringFacet.attributes.find(
        (attr: Attribute) => attr.code === 'opticheskaya-sila',
      );
      diopters.value = foundAttribute ? (foundAttribute as Attribute) : null;
    } else {
      diopters.value = null;
    }
  } catch (e) {
    serverLog(e, true);
  }
}

await initBrand();

onMounted(async () => {
  await fetchKontaktnyeLinziProducts();
  await getDiopters();
});

const { b } = useStyle('kontaktnye-linzi');
useSeoMeta(seoConfig.kontaktnyeLinzi(pageUrl));
</script>

<style scoped lang="scss">
$block: kontaktnye-linzi;

.#{$block} {
  padding: 0 18px;

  @include tablet {
    padding: 0;
  }

  &__header-banner {
    position: relative;
    width: 100%;
    height: 210px;
    margin-bottom: 32px;
  }

  &__banner-img {
    width: 100%;
    height: 100%;
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__banner-img-mobile {
    width: 100%;
    height: 100%;
    display: block;

    @include tablet {
      display: none;
    }
  }

  &__text-block {
    position: absolute;
    left: 18px;
    top: 85px;
    color: color(primary);
    padding-right: 85px;

    @include tablet {
      left: 61px;
    }
  }

  &__banner-title {
    @include fontSemiBoldH3;

    @include small-desktop {
      @include fontBoldH1Little;
    }
  }

  &__banner-desc {
    position: relative;
    top: -5px;
    @include fontCapture;
    font-weight: 300;
    margin-bottom: 5px;

    @include small-desktop {
      @include fontRegularH3;
      font-weight: 300;
    }
  }

  &__sub-title,
  &__products-sub-title {
    @include fontBoldH3;
    margin-bottom: 31px;
  }

  &__products-sub-title {
    margin-bottom: 9px;
  }

  &__banner-section {
    margin-bottom: 46px;
  }

  &__periods {
    display: flex;
    flex-direction: column;
    gap: 17px;

    @include hover {
      cursor: pointer;
    }

    @include tablet {
      gap: 42px;
      flex-direction: row;
    }
  }

  &__period-img {
    height: auto;
    width: 100%;

    @include tablet {
      height: 60px;
      width: auto;
    }

    @include small-desktop {
      height: 80px;
    }

    @include desktop {
      height: 100px;
    }
  }

  &__cards {
    display: grid;
    grid-template-columns: 1fr 1fr;

    @include tablet {
      display: none;
    }
  }

  &__cards-swiper {
    position: relative;
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__button-show-more {
    display: block;
    width: 100%;
    margin-top: 20px;
    height: 52px;

    @include tablet {
      display: none;
    }
  }

  :deep(.swiper) {
    padding: 0;
  }

  :deep(.kontaktnye-linzi__cards) {
    gap: 10px;
  }
}
</style>
