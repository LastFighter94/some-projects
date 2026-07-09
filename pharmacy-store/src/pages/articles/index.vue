<template>
  <div :class="b(true)">
    <UiBreadcrumbs :list="getBreadCrumbs" />
    <UiContainer>
      <div :class="b('page')">
        <div :class="b('title')">Статьи</div>
        <div :class="b('content')">
          <div v-if="isLoading" :class="b('spinner')">
            <UiSpinLoader :size="CATALOG_SPINNER_SIZE" />
          </div>
          <ArticleItem
            v-for="(item, index) in page"
            :key="index"
            :promo="item"
          />
        </div>
        <UiPagination
          v-model:page="pagination.currentPage"
          :total-pages="pagination.totalPages"
          :class="b('pagination')"
          @update:page="onChangePage"
        />
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { navigateTo, useRequestURL } from 'nuxt/app';
import { ArticleItem } from './components/article-item';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiPagination } from '@/shared/ui/pagination';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useStyle } from '@/shared/lib/style';
import { getQueryValue, routerPathContext } from '@/router';
import {
  CATALOG_SPINNER_SIZE,
  MAX_NUM_ARTICLES_PER_PAGE,
  seoConfig,
} from '@/shared/config';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { usePagination } from '@/app/api/lib/pagination';
import { articleApi, ArticleItemData } from '@/entities/article';
import { useCityStore } from '@/entities/city';

// useRouteCache((helper) => {
//   helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:articles']);
// });

const pageUrl = useRequestURL();
const cityStore = useCityStore();
const route = useRoute();
const routerManager = routerPathContext({ cityPrefix: cityStore.cityPrefix });

const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: cityStore.mainPageName,
    link: routerManager.index(),
  },
  {
    name: 'Статьи',
  },
]);

const { page, pagination, isLoading, watchHandler, getPage } =
  usePagination<ArticleItemData>('getListArticles', () =>
    articleApi.getList({
      page: getQueryValue('number', route.query.page),
      size: MAX_NUM_ARTICLES_PER_PAGE,
    }),
  );

function onChangePage(newPage: number) {
  navigateTo(routerManager.article({ ...route.query, page: newPage }));
}

watch(() => route.query, watchHandler);

getPage();

useSeoMeta(seoConfig.articleListPage(pageUrl));

const { b } = useStyle('articles');
</script>

<style scoped lang="scss">
$block: 'articles';

.#{$block} {
  &__content {
    position: relative;
  }

  &__spinner {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: color(white-light, 0.5);
    color: color(primary);
    z-index: 1;
  }
}

.#{$block}--theme--366 {
  .#{$block}__page {
    padding: 0 30px 15px;

    @include small-tablet {
      padding: 15px 30px;
    }
    @include tablet {
      padding: 20px 0;
    }
  }

  .#{$block}__title {
    @include fontMedH3Little;
    padding-bottom: 15px;
    border-bottom: 1px solid color(grey-concrete);

    @include tablet {
      @include fontRegH1;
      padding-bottom: 20px;
    }
  }

  .#{$block}__pagination {
    padding: 16px 0;
  }
}

.#{$block}--theme--gz {
  .#{$block}__page {
    border: 1px solid color(grey-concrete);
  }

  .#{$block}__title {
    @include fontMedH3Little;
    padding: 15px 10px 0;

    @include tablet {
      @include fontMed34;
      padding: 20px 20px 0;
    }
    @include desktop {
      padding: 20px 24px 0;
    }
  }

  .#{$block}__content {
    display: grid;
    grid-template-columns: 1fr;
    grid-gap: 15px;
    padding: 15px 10px;

    @include tablet {
      grid-template-columns: repeat(3, 1fr);
      padding: 20px 24px;
    }
    @include small-desktop {
      padding: 20px 20px;
    }
    @include desktop {
      grid-template-columns: repeat(4, 1fr);
      padding: 20px 24px;
    }
  }

  .#{$block}__pagination {
    padding: 10px 0;
    border-top: 1px solid color(grey-concrete);
  }
}
</style>
