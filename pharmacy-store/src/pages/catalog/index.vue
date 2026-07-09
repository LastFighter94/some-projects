<template>
  <div :class="b(true)">
    <CatalogPageWidget
      :ad-params="{
        containerId,
        p1,
        p2,
      }"
      :custom-title-fn="customPageTitle"
      @init-page="onInitPage"
    >
      <template #beforeList>
        <ProductTagList
          v-if="page.subsections.length"
          :list="page.subsections"
          :type="ProductTagType.FILTER"
          :class="b('subsection')"
        />

        <div :class="b('catalog-list-banner')">
          <CategoryListPageBanner :category-id="page.id" />
        </div>
      </template>
      <template #afterList>
        <div v-if="getSeoText" :class="b('note-text')" v-html="getSeoText" />
        <div
          v-if="showSeoText"
          :class="b('note-text-region')"
          v-html="getSeoTextBaseRegion"
        />
        <UiContainer
          v-if="page.popularManufacturers?.length"
          only-mobile
          :class="b('popular-container')"
        >
          <div :class="b('popular')">
            {{ $t('catalog.popularManufacturers') }}
          </div>
          <ProductTagList
            :class="b('popular-list')"
            :list="page.popularManufacturers"
          />
        </UiContainer>
      </template>
      <template #afterContent>
        <UiContainer v-if="page.textBlock" only-mobile>
          <div :class="b('text', true)">{{ page.textBlock }}</div>
        </UiContainer>
      </template>
    </CatalogPageWidget>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRequestURL, useSeoMeta } from 'nuxt/app';
import { CatalogPageWidget } from '@/features/catalog/page';
import { useStyle } from '@/shared/lib/style';
import { UiContainer } from '@/shared/ui/blocks/container';
import { ProductTagList } from '@/features/product/tag-list';
import { ProductTagType } from '@/features/product/tag';
import { CatalogPageData, defaultCatalogPage } from '@/entities/catalog';
import { CACHE_TIME, microMarkupConfig, seoConfig } from '@/shared/config';
import { MOW_CITY_ID, useCityStore } from '@/entities/city';
import { useMindbox } from '@/shared/services/mindbox';
import { CategoryListPageBanner } from '@/features/banner/category-list-page';
import { ProductCardData } from '@/features/product/card';
import {
  CatalogFilterItemType,
  CatalogFilterType,
} from '@/features/catalog/filter-item';
import { getMetaUrl } from '@/shared/config/seo.ts';

useRouteCache((helper) => {
  helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:catalog']);
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const cityStore = useCityStore();
const mindbox = useMindbox();
const pageUrl = useRequestURL();
const containerId = isDefaultTheme
  ? 'adfox_175579944962396156'
  : 'adfox_175580154361966156';

const p1 = isDefaultTheme ? 'djuqy' : 'djurq';
const p2 = 'jofc';

const { b } = useStyle('catalog');
const page = ref<CatalogPageData>({ ...defaultCatalogPage });

function onInitPage(pageFromWidget: CatalogPageData) {
  const productsMinPriceList: number[] = pageFromWidget.products.map(
    (product: ProductCardData) => product.price?.value ?? 0,
  );
  if (productsMinPriceList && productsMinPriceList.length) {
    pageFromWidget.minPrice = Math.min(...productsMinPriceList);
  }

  page.value = pageFromWidget;

  changeMetaData();
}

const showSeoText = computed(() => {
  return (
    page.value.seoTextBaseRegion &&
    page.value.pagination.currentPage === 1 &&
    (!cityStore.activeCity ||
      String(cityStore.activeCity?.cityId) === String(MOW_CITY_ID)) &&
    !manufacturerText.value &&
    !productFormText.value &&
    !prescriptionText.value
  );
});

const getCheckedItem = (filterId: string) => {
  const filter = page.value.filters.find(
    (item: CatalogFilterType) => item.id === filterId,
  );
  return filter
    ? filter.items?.find((item: CatalogFilterItemType) => item.checked === true)
    : null;
};

const manufacturerText = computed(() => {
  const manufacturer = getCheckedItem('manufacturer');
  return manufacturer ? `от ${manufacturer.name}` : '';
});

const productFormText = computed(() => {
  const productForm = getCheckedItem('productform');
  return productForm ? productForm.name.toLowerCase() : '';
});

const prescriptionText = computed(() => {
  const prescription = getCheckedItem('prescription');
  if (!prescription) {
    return '';
  }

  return prescription.name === 'да' ? '(по рецепту)' : '(без рецепта)';
});

const activeIngredientText = computed(() => {
  const activeIngredient = getCheckedItem('activeingredient');
  return activeIngredient ? activeIngredient.name : '';
});

function customPageTitle(page: CatalogPageData) {
  const { activeCityOrRegionDecName } = cityStore;

  const reManufacturer = isDefaultTheme
    ? manufacturerText.value?.replace(/^от\s+(.+)$/, 'от производителя $1')
    : manufacturerText.value;

  return `${page.seoH1 || page.title}${!manufacturerText.value && productFormText.value ? ':' : ''} ${reManufacturer}${manufacturerText.value && productFormText.value ? ':' : ''} ${productFormText.value} ${prescriptionText.value} ${activeCityOrRegionDecName !== 'Москве и МО' ? `в ${activeCityOrRegionDecName}` : ''}`;
}

const getSeoText = computed(() => {
  return formSeoText(page.value.seoText || '');
});

const getSeoTextBaseRegion = computed(() => {
  return formSeoText(page.value.seoTextBaseRegion || '');
});

watch([manufacturerText, productFormText, prescriptionText], () => {
  changeMetaData();
});

function formSeoText(text: string) {
  const replacements = {
    region: cityStore.activeCity?.name || cityStore.activeRegion?.name || '',
    decReg:
      cityStore.activeCity?.decName || cityStore.activeRegion?.decName || '',
    categoryTitle: page.value.title || '',
    decCatTitle: page.value.decName || '',
  };

  return Object.entries(replacements).reduce((text, [key, value]) => {
    if (text) {
      return text.replace(new RegExp(`@${key}`, 'g'), value);
    }
    return '';
  }, text || '');
}

function changeMetaData() {
  const micro = microMarkupConfig.catalogPage(
    page.value.title,
    page.value.products,
    page.value.decName,
  );

  const base = {
    link: [],
  };

  // если просматриваем какую то внутреннюю страницу - тогда установим canonical
  const { pagination } = page.value;
  if (pagination?.currentPage && pagination?.currentPage > 1) {
    // @ts-ignore
    base.link = [{ rel: 'canonical', href: getMetaUrl() }];
  }

  useHead({
    ...micro,
    ...base,
  });

  useSeoMeta(
    seoConfig.categoryPage(
      pageUrl,
      page.value.seoH1 || page.value.title,
      page.value.decName,
      page.value.minPrice || 0,
      manufacturerText.value,
      productFormText.value,
      prescriptionText.value,
      activeIngredientText.value,
      page.value.pagination,
    ),
  );
}

onMounted(() => {
  if (page.value.id) {
    mindbox.viewCategory(page.value.id);
  }
});
</script>

<style scoped lang="scss">
$block: 'catalog';

.#{$block} {
  &__popular-list {
    margin-bottom: 40px;
  }

  &__text {
    padding: 12px;
    border-radius: 8px;
    margin-bottom: 40px;

    @include tablet {
      padding: 20px;
    }
  }

  &__note-text {
    @include fontCapture(24px);
    border-top: 1px solid color(grey-concrete);
    border-bottom: 1px solid color(grey-concrete);
  }

  &__catalog-list-banner {
    padding: 8px 16px 12px 16px;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__subsection {
      order: 4;
      padding: 0 16px 12px;

      @include desktop {
        order: 2;
        padding: 0;
        margin-bottom: 16px;
      }
    }

    &__catalog-list-banner {
      order: 2;

      @include desktop {
        order: 3;
      }
    }

    &__popular-container {
      order: 6;
    }

    &__popular {
      @include fontRegH2;
      margin-top: 20px;
      margin-bottom: 24px;
    }

    &__note-text {
      @include fontCapture(19px);
      order: 7;
      margin: 16px 16px 30px 16px;

      @include tablet {
        line-height: 22px;
        margin: 16px 0 30px 0;
      }

      @include small-desktop {
        line-height: 24px;
      }
    }

    &__note-text-region {
      @include fontCapture(19px);
      order: 8;
      margin: 0 16px 30px;

      @include tablet {
        line-height: 22px;
      }

      @include small-desktop {
        line-height: 24px;
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__subsection {
      padding: 0 16px 16px;

      @include desktop {
        display: none;
      }
    }

    &__popular {
      @include fontMedH3Little;
      margin-top: 40px;
      margin-bottom: 12px;

      @include tablet {
        @include fontMedH3;
        margin-bottom: 16px;
      }
    }

    &__note-text {
      @include fontCapture(19px);
      margin: 26px 16px 10px 16px;

      @include tablet {
        @include fontRegular15;
        line-height: 22px;
      }

      @include small-desktop {
        @include fontRegular;
      }
    }

    &__note-text-region {
      @include fontCapture(19px);
      margin: 0 16px 30px;

      @include tablet {
        @include fontRegular15;
        line-height: 22px;
      }

      @include small-desktop {
        @include fontRegular;
      }
    }
  }
}

.#{$block}__text--theme--366 {
  @include fontRegular;
  background-color: #ecf4fa;
}

.#{$block}__text--theme--gz {
  @include fontCapture;
  background-color: color(blue-gray-fon);
}
</style>
