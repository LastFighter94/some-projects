<template>
  <div>
    <UiContainer with-paddings>
      <CatalogWidget :show-empty="false" @executed-request="updateSuggestions">
        <template #header="{ products, loading }">
          <SRHeaderSection
            :search-query="searchQuery"
            :product-count="products.length"
            :suggestions="suggestionsForEmptyResults"
            :is-loading="loading"
          />
        </template>
      </CatalogWidget>

      <ProductsBlock
        v-if="addPlacementInfo[adPlacementsKeys.canBeLiked]?.length"
        :id="1"
        :name="adPlacementsKeys.canBeLiked"
        :products="addPlacementInfo[adPlacementsKeys.canBeLiked] ?? []"
      />

      <ProductsBlock
        v-if="addPlacementInfo[adPlacementsKeys.previousWatched]?.length"
        :id="2"
        :name="adPlacementsKeys.previousWatched"
        :products="addPlacementInfo[adPlacementsKeys.previousWatched] ?? []"
      />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import CatalogWidget from '~/features/catalog-widget/component.vue';
import { SRHeaderSection } from './components/sr-header-section';
import { UiContainer } from '~/shared/ui/blocks/container';
import { getQueryValue } from '~/router';
import { AllowedCatalogWidgetQueryKey } from '~/entities/catalog/model';
import { ProductsBlock } from '~/features/products-block';
import type { ProductSearchDto } from '~/entities/product/model/server-model.ts';
import { adPlacementApi } from '~/entities/ad-placement';
import { productApi } from '~/entities/product';
import type { ProductSuggests } from '~/entities/product/model/product.ts';

const route = useRoute();

const suggestionsForEmptyResults = ref<ProductSuggests | null>(null);

const searchQuery = computed(() =>
  getQueryValue('string', route.query[AllowedCatalogWidgetQueryKey.text]),
);

async function updateSuggestions(productCount: number) {
  if (productCount) {
    suggestionsForEmptyResults.value = null;
    return;
  }

  if (process.server) {
    const { data } = await useAsyncData('getSuggestions', () =>
      productApi.getSuggests(searchQuery.value),
    );

    suggestionsForEmptyResults.value = data.value;
  } else {
    suggestionsForEmptyResults.value = await productApi.getSuggests(
      searchQuery.value,
    );
  }
}

const adPlacementsKeys = {
  canBeLiked: 'Вам может понравиться',
  previousWatched: 'Вы недавно смотрели',
};
const addPlacementInfo = ref<Record<string, ProductSearchDto[] | null>>({});

const { data } = await useAsyncData('getTabs', () => adPlacementApi.getTabs());
const tabList = data.value;

if (tabList?.length) {
  const promises = tabList
    .filter((v) => Object.values(adPlacementsKeys).includes(v.title))
    .map(async (v) => {
      const items = await productApi.getProductsByIds(v.productIds);
      return {
        title: v.title,
        items,
      };
    });
  const results = await Promise.all(promises);

  results.forEach(({ title, items }) => {
    addPlacementInfo.value[title] = items;
  });
}
</script>

<style scoped lang="scss"></style>
