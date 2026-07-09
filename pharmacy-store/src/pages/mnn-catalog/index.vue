<template>
  <CatalogPageWidget
    :title-prefix="$t('mnn.catalog')"
    :ad-params="{
      containerId,
      p1,
      p2,
    }"
    @init-page="onInitPage"
  >
    <template #afterList="{ page }">
      <HydrationObserver
        id="mnn-catalog-similarity"
        :class="b(true)"
        height="250px"
        :init="getSimilarProducts"
      >
        <template #default="{ data = [] } = {}">
          <h2 v-if="data?.length" :class="b('title')">
            Похожие товары из категории {{ catalogPage.title }}
          </h2>
          <ProductList
            v-if="data?.length"
            :products="data"
            :is-desktop="page.viewType === ProductCardViewType.ROW"
            :is-grid="page.viewType === ProductCardViewType.GRID"
          />

          <InstructionForUse
            v-if="page.attributes?.length"
            :class="b('instruction-section-body')"
            :attributes="page.attributes"
            :title="`${$t('product.ospPage.instruction')} ${catalogPage.title}`"
          />
        </template>
      </HydrationObserver>

      <div :class="b('description', true)">
        <DescriptionSources />
      </div>
    </template>
  </CatalogPageWidget>
</template>

<script setup lang="ts">
import { useRequestURL } from 'nuxt/app';
import { CatalogPageWidget } from '@/features/catalog/page';
import { CACHE_TIME, microMarkupConfig, seoConfig } from '@/shared/config';
import { CatalogPageData } from '@/entities/catalog';
import { HydrationObserver } from '@/features/hydration-observer';
import { ProductList } from '@/features/product/list';
import { ProductCardViewType } from '@/features/catalog/sort-panel';
import { useStyle } from '@/shared/lib/style.ts';
import { DescriptionSources, productApi } from '@/entities/product';
import { THEME } from '@/shared/lib/theme';
import { InstructionForUse } from '@/features/instruction-for-use';

const {
  public: { isDefaultTheme, theme },
} = useRuntimeConfig();

const pageUrl = useRequestURL();
const containerId = isDefaultTheme
  ? 'adfox_173815914439359080'
  : 'adfox_17381591966229080';

const p1 = isDefaultTheme ? 'dfwvl' : 'dfwvn';
const p2 = 'ixfw';

const catalogPage = reactive<
  Pick<CatalogPageData, 'title'> & {
    showProductsAsList: boolean;
    firstProductId: string;
  }
>({
  showProductsAsList: true,
  title: '',
  firstProductId: '',
});

// useRouteCache((helper) => {
//   helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:mnn-catalog']);
// });

function onInitPage(page: CatalogPageData) {
  catalogPage.showProductsAsList = page.viewType === ProductCardViewType.ROW;
  catalogPage.title = page.title;
  catalogPage.firstProductId = page.products[0]?.id || '';

  useHead(microMarkupConfig.catalogPage(page.title, page.products));
  useSeoMeta(seoConfig.mnnCatalogPage(pageUrl, page.title));

  console.log('page', page);
}

function getSimilarProducts() {
  return productApi.getSimilarProducts(
    {
      productId: catalogPage.firstProductId,
    },
    theme as THEME,
  );
}

const { b } = useStyle('mnn-catalog');
</script>

<style lang="scss" scoped>
$block: mnn-catalog;

.#{$block} {
  &__description {
    order: 6;
    margin-bottom: 40px;
  }
}

.#{$block}--theme--366 {
  order: 5;

  .#{$block}__title {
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
}

.#{$block}--theme--gz {
  padding: 16px;
  background: color(blue-gray-fon);
  order: 0;

  @include desktop {
    padding: 0;
    background: none;
  }

  .#{$block}__title {
    @include fontH1MobileGz;
    margin-bottom: 16px;
    padding: 0 16px;

    @include tablet {
      @include fontMedH1Little;
      padding: 0;
      margin-bottom: 20px;
    }
  }
}
</style>
