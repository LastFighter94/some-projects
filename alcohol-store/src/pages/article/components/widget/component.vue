<template>
  <div :class="b()">
    <p :class="b('title')">Блог</p>

    <ArticleCategories
      v-if="serverCategories.length"
      :categories="serverCategories"
      :default-selected-category="selectedCategory"
      @select-category="onRedirectToArticleCategoryPage"
      @reset-categories="onRedirectToGeneralArticlePage"
    />

    <template v-if="pageItemsArr.length">
      <div :class="b('products-block-desktop')">
        <template v-if="isLoading">
          <SkeletonArticle
            v-for="i in defaultSkeleton"
            :key="`skeleton-${i}`"
          />
        </template>
        <template v-else>
          <ArticleCardItem
            v-for="(item, i) in pageItemsArr"
            :key="`card-${i}`"
            :item="item"
          />
        </template>
        <!--      <template v-for="(block, index) in blocks" :key="index">-->
        <!--        &lt;!&ndash; если тип блока card, render 12 ArticleCardItem &ndash;&gt;-->
        <!--        <template v-if="block.type === 'card'">-->
        <!--          <ArticleCardItem-->
        <!--            v-for="(item, i) in block.items"-->
        <!--            :key="`card-${index}-${i}`"-->
        <!--            :item="item"-->
        <!--          />-->
        <!--        </template>-->
        <!--        &lt;!&ndash; если тип блока flex, render ArticleProductsFlexBlock &ndash;&gt;-->
        <!--        <template v-else-if="block.type === 'flex'">-->
        <!--          <ArticleProductsFlexBlock :articles="block.items" />-->
        <!--        </template>-->
        <!--      </template>-->
      </div>

      <div :class="b('products-block-mobile')">
        <template v-if="isLoading">
          <SkeletonArticle
            v-for="i in defaultSkeleton"
            :key="`skeleton-${i}`"
          />
        </template>
        <template v-else>
          <ArticleCardItem
            v-for="(item, i) in pageItemsArr"
            :key="`card-${i}`"
            :item="item"
          />
        </template>
      </div>

      <div :class="b('pagination')">
        <UiButton
          v-if="pagination.totalPages > pagination.currentPage"
          :class="b('button')"
          :size="BtnSizes.VerySlim"
          :color="BtnColors.GhostLavender"
          name="Показать еще"
          @click="onAddingPages()"
        />
        <UiPagination
          v-model:page="pagination.currentPage"
          :total-pages="pagination.totalPages"
          @update:page="onChangePage"
        />
      </div>
    </template>
    <div v-else :class="b('empty')">Ничего не найдено</div>

    <EventsBlock />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { ArticleCategories } from '~/pages/article/components/categories';
import { ArticleCardItem } from '~/pages/article/components/card';
import { UiPagination } from '~/shared/ui/pagination';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
// import { ArticleProductsFlexBlock } from '~/pages/article/components/flex-block';
import { EventsBlock } from '~/features/events-block';
import {
  articleApi,
  type ArticleCategoryFromServer,
  type ArticleItemData,
  type ArticleSearchRequestDto,
} from '~/entities/article';
import { getQueryValue, routerName, routerRusNameByRouterName } from '~/router';
import { usePagination } from '~/app/api/lib/pagination';
import { MAX_NUM_ARTICLES_PER_PAGE } from '~/shared/config';
import { SkeletonArticle } from '~/features/skeleton/article';
import { useBreadCrumbsStore } from '~/entities/breadCrumbStore/store.ts';
import type { Breadcrumb } from '~/shared/ui/breadcrumbs';

const { b } = useStyle('article-widget');

const nuxtApp = useNuxtApp();
const route = useRoute();
const router = useRouter();

const breadCrumbsStore = useBreadCrumbsStore();

const breadCrumbList: Breadcrumb[] = [
  {
    name: routerRusNameByRouterName[routerName.INDEX],
    link: { name: routerName.INDEX },
  },
  {
    name: routerRusNameByRouterName[routerName.BLOG],
    link: { name: routerName.BLOG },
  },
];
const defaultSkeleton = MAX_NUM_ARTICLES_PER_PAGE;

const fetchArticlesKey = computed(() => `fetch-articles-${route.params.id}`);
const serverCategories = useState<ArticleCategoryFromServer[]>(() => []);

const categoryUrlCode = getQueryValue('string', route.params.id);
const selectedCategory = computed(() =>
  categoryUrlCode
    ? serverCategories.value?.find((v) => v.urlCode === categoryUrlCode)
    : null,
);

const {
  pageItemsArr,
  pagination,
  isLoading,
  watchHandler,
  getPage,
  onChangePage,
  onAddingPages,
} = usePagination<ArticleItemData>(
  fetchArticlesKey,
  route,
  () => {
    const req: ArticleSearchRequestDto = {
      page: getQueryValue('number', route.query.page),
      size: MAX_NUM_ARTICLES_PER_PAGE,
    };

    if (selectedCategory.value?.id) {
      req.categoryId = selectedCategory.value.id;
    }

    return articleApi.getList(req);
  },
  nuxtApp,
);

watch(() => route.query, watchHandler);

await callOnce(async () => {
  const { data } = await useAsyncData('get-article-categories', () =>
    articleApi.getCategories(),
  );

  serverCategories.value = data.value ?? [];
});

await getPage();

if (selectedCategory.value) {
  breadCrumbList.push({
    name: selectedCategory.value.name,
  });
} else if (categoryUrlCode) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
  });
}

breadCrumbsStore.setBreadCrumbsArr(breadCrumbList);

function onRedirectToArticleCategoryPage(category: ArticleCategoryFromServer) {
  isLoading.value = true;
  router.push({
    name: routerName.BLOG,
    params: { id: category.urlCode },
  });
}

function onRedirectToGeneralArticlePage() {
  isLoading.value = true;
  router.push({ name: routerName.BLOG });
}

// вычисляемый массив блоков
// const blocks = computed(() => {
//   const items = [
//     ...pageItemsArr.value,
//     ...pageItemsArr.value,
//     ...pageItemsArr.value,
//     ...pageItemsArr.value,
//     ...pageItemsArr.value,
//     ...pageItemsArr.value,
//   ]; // копия массива
//   const result: Array<{ type: 'card' | 'flex'; items: ArticleItemData[] }> = [];
//
//   let i = 0;
//   while (i < items.length) {
//     // блок из 3 ArticleProductsFlexBlock
//     const flexItems = items.slice(i, i + 3);
//     if (flexItems.length) {
//       result.push({ type: 'flex', items: flexItems });
//     }
//     i += 3;
//
//     // блок из 12 ArticleCardItem
//     const cardItems = items.slice(i, i + 12);
//     if (cardItems.length) {
//       result.push({ type: 'card', items: cardItems });
//     }
//     i += 12;
//   }
//
//   return result;
// });
</script>

<style scoped lang="scss">
$block: 'article-widget';

.#{$block} {
  &__title {
    color: color(dark-violet);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__products-block-desktop {
    display: none;

    @include desktop {
      justify-content: center;
      flex-wrap: wrap;
      gap: 20px;
      display: flex;
      margin-top: 40px;
      row-gap: 28px;
    }
  }

  &__products-block-mobile {
    margin-top: 32px;
    flex-wrap: wrap;
    align-items: center;
    gap: 20px;
    display: flex;

    @include desktop {
      display: none;
    }
  }

  &__pagination {
    margin-top: 32px;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;

    @include small-desktop {
      margin-top: 40px;
      gap: 28px;
    }
  }

  &__button {
    width: 100%;
    height: 46px;

    @include small-desktop {
      max-width: 200px;
      height: 50px;
    }
  }

  &__empty {
    margin: 40px;

    @include font(h2);
  }
}
</style>
