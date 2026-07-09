<template>
  <div :class="b()">
    <UiContainer with-paddings>
      <!--      <p @click="test('cognac')">test</p>-->

      <HeadSection
        :category-name="catalogFiltersStore.getCategoryName"
        :product-count="catalogFiltersStore.getCategoryProductsCount"
      />

      <CategoryGridWine
        v-if="catalogFiltersStore.getCategoryName === categoryNames.wine"
      />

      <CatalogWidget />

      <ProductsBlock
        v-if="
          catalogFiltersStore.getCategoryName !== categoryNames.teaAndCoffee &&
          isMounted &&
          addPlacementInfo[adPlacementsKeys.canBeLiked]?.length
        "
        :id="1"
        :name="adPlacementsKeys.canBeLiked"
        :products="addPlacementInfo[adPlacementsKeys.canBeLiked] ?? []"
      />

      <ProductsBlock
        v-if="
          isMounted &&
          addPlacementInfo[adPlacementsKeys.previousWatched]?.length
        "
        :id="2"
        :name="adPlacementsKeys.previousWatched"
        :products="addPlacementInfo[adPlacementsKeys.previousWatched] ?? []"
      />

      <ArticlesBlock
        :id="3"
        :button-text="'Смотреть все статьи'"
        :name="'Статьи'"
        :options="['Все', 'Коктейли', 'Советы', 'Обзоры', 'Гиды по напиткам']"
        :items="articles || []"
      />

      <WineRecommendations />

      <EventsBlock />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAsyncData } from 'nuxt/app';

import { UiContainer } from '~/shared/ui/blocks/container';
import { HeadSection } from '~/pages/product-catalog-category/components/head-section';
import { CategoryGridWine } from '~/pages/product-catalog-category/components/category-grid-wine';
import { useStyle } from '~/shared/lib/style';
import { ArticlesBlock } from '~/features/articles-block';
import { EventsBlock } from '~/features/events-block';
import { ProductsBlock } from '~/features//products-block';
import { WineRecommendations } from '~/pages/product-catalog-category/components/wine-recomendations';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';
import { categoryNames } from '~/entities/catalog/model/store-model.ts';
import { catalogApi } from '~/entities/catalog';
import { useBreadCrumbsStore } from '~/entities/breadCrumbStore/store.ts';
import { breadCrumbAdapter } from '~/shared/ui/breadcrumbs';
import { type ProductSearchDto } from '~/entities/product/model/server-model.ts';
import { type PlacementTabFromServer } from '~/entities/ad-placement/model';
import { adPlacementApi } from '~/entities/ad-placement';
import { productApi } from '~/entities/product';
import { adPlacementsKeys } from '~/pages/product-catalog-category/models.ts';
import type { CatBreadCrumb } from '~/entities/breadCrumbStore/model/store-model.ts';
import { mockCategoryBreadCrumbs } from '~/pages/product-catalog-category/components/category-filters-and-products/filters-block/models.ts';
import { type ArticleItemData } from '~/entities/article/model';
import { articleApi } from '~/entities/article';
import { MAX_NUM_ARTICLES_IN_SLIDER } from '~/shared/config';
import CatalogWidget from '~/features/catalog-widget/component.vue';

const addPlacementInfo = ref<Record<string, ProductSearchDto[] | null>>({});
const articles = ref<ArticleItemData[]>([]);

const route = useRoute();

const isMounted = ref(false);

// catalog не трогаю по просьбе Алексея
onMounted(async () => {
  // ad placements

  const tabList: PlacementTabFromServer[] | null =
    await adPlacementApi.getTabs();

  if (tabList) {
    const promises = tabList.map(async (i) => {
      const items = await productApi.getProductsByIds(i.productIds);
      return {
        title: i.title,
        items,
      };
    });
    const results = await Promise.all(promises);

    results.forEach(({ title, items }) => {
      addPlacementInfo.value[title] = items;
    });
  }

  // get default catalog info

  const response = await catalogApi.getCatalogPage(routeName, {
    page: 1,
    size: catalogFiltersStore.getSizePerPage,
    filters: { category: currentCategory, facets: {} },
  });

  catalogFiltersStore.setCategoryInfoObj(response);
  catalogFiltersStore.setFacetResponse(response?.data?.facets ?? []);
  catalogFiltersStore.setCategoryProductsBeingFetchedNum(1);

  //
  //
  //

  if (Object.entries(route.query).length) {
    Object.entries(route.query).forEach(([code, value]) => {
      // Если это price, обрабатываем отдельно
      if (code === 'price' && typeof value === 'string') {
        const [min, max] = value.split('-').map(Number);
        if (!Number.isNaN(min) && !Number.isNaN(max)) {
          catalogFiltersStore.setSelectedFacets(
            'NUMBER',
            { label: `${min}-${max}`, value: { min, max } },
            true,
            'price',
          );
        }
        return; // выходим, чтобы не обрабатывать дальше
      }

      // Для всех остальных фасетов
      const selectedLabels = (value as string).split('_-_'); // разбиваем строку на массив

      // Ищем тип по code в getFacetResponse
      let foundType: string | undefined;

      response?.data?.facets?.forEach((facetGroup) => {
        facetGroup.attributes?.forEach((attr) => {
          if (attr.code === code) {
            foundType = facetGroup.type;
          }
        });
      });

      if (!foundType) return; // если тип не найден, пропускаем

      // Вызываем setSelectedFacets для каждого label
      selectedLabels.forEach((label) => {
        const item = { label, value: label }; // value можно оставить как label
        catalogFiltersStore.setSelectedFacets(foundType!, item, true, code);
      });
    });
  }

  //
  //
  //

  const data = response?.data;
  const metaData = response?.metadata;

  if (metaData?.breadcrumbs) {
    useBreadCrumbsStore().setBreadCrumbsArr(
      breadCrumbAdapter(metaData?.breadcrumbs ?? []),
    );
  }

  let categoryBreadCrumbs: CatBreadCrumb[] = [];
  categoryBreadCrumbs = [];

  categoryBreadCrumbs.push({ name: 'Все разделы', url: 'all' });

  if (route.params.id === 'all') {
    categoryBreadCrumbs = mockCategoryBreadCrumbs;

    useBreadCrumbsStore().setCategoryBreadCrumbs(categoryBreadCrumbs);
    // и дальше не идти
  } else {
    categoryBreadCrumbs.push({ name: data?.name ?? '', url: data?.url ?? '' });

    if (data?.children) {
      categoryBreadCrumbs = [
        ...categoryBreadCrumbs,
        ...(data.children as CatBreadCrumb[]),
      ];

      useBreadCrumbsStore().setCategoryBreadCrumbs(categoryBreadCrumbs);
    }
  }

  if (data?.products) {
    catalogFiltersStore.setTotalPages(
      data.products.total < catalogFiltersStore.getSizePerPage
        ? 0
        : Math.ceil(data.products.total / catalogFiltersStore.getSizePerPage),
    );
    catalogFiltersStore.setCategoryInfoObj(response);
    catalogFiltersStore.setProductsArr(data.products.items);
  }

  isMounted.value = true;
});

async function initArticle() {
  const { data } = await useAsyncData('getArticleListForMainPage', () =>
    articleApi.getList({
      page: 1,
      size: MAX_NUM_ARTICLES_IN_SLIDER,
    }),
  );
  const serverData = data.value;

  if (serverData) {
    articles.value = serverData.list;
  }
}

await initArticle();
const catalogFiltersStore = useCatalogFiltersStore();

const { b } = useStyle('product-catalog-category-block');

const routeName = route.name;

const categoryId = route.params.id as string | undefined;

const currentCategory = categoryId ?? 'default';

catalogFiltersStore.setCategoryName(
  categoryNames[currentCategory as keyof typeof categoryNames],
);
</script>

<style scoped lang="scss">
$block: 'product-catalog-category-block';

.#{$block} {
}
</style>
