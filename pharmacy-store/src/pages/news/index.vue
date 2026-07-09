<template>
  <div :class="b()">
    <UiBreadcrumbs :list="getBreadCrumbs" />

    <UiContainer>
      <div :class="b('content')">
        <div :class="b('head')">
          <p :class="b('title')">Новости</p>
          <p :class="b('sub-title')">
            Читайте актуальные новости о красоте и здоровье
          </p>
        </div>

        <div :class="b('news-block')">
          <NewsItem v-for="(item, index) in page" :key="index" :data="item" />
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
import { watch, ref } from 'vue';
import { useRoute } from 'vue-router';
import { navigateTo, useRequestURL } from 'nuxt/app';
import { UiPagination } from '@/shared/ui/pagination';
import { UiContainer } from '@/shared/ui/blocks/container';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useStyle } from '@/shared/lib/style';
import { getQueryValue, routerPathContext } from '@/router';
import { usePagination } from '@/app/api/lib/pagination';
import { seoConfig } from '@/shared/config';
import { newsApi, NewsItemData } from '@/entities/news';
import { NewsItem } from '@/pages/news/components/news-item';
import { useCityStore } from '@/entities/city';

const cityStore = useCityStore();
const route = useRoute();
const routerManager = routerPathContext({ cityPrefix: cityStore.cityPrefix });
const pageUrl = useRequestURL();
const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: cityStore.mainPageName,
    link: routerManager.index(),
  },
  {
    name: 'Новости',
  },
]);

const { watchHandler, getPage, page, pagination } = usePagination<NewsItemData>(
  'getListNews',
  () =>
    newsApi.getList({
      page: getQueryValue('number', route.query.page),
      size: 20,
    }),
);

function onChangePage(newPage: number) {
  navigateTo(routerManager.news({ ...route.query, page: newPage }));
}

watch(() => route.query, watchHandler);

getPage();
useSeoMeta(seoConfig.newsPage(pageUrl));

const { b } = useStyle('news');
</script>

<style scoped lang="scss">
$block: 'news';

.#{$block} {
  &__content {
    padding: 0 16px;

    @include tablet {
      padding: 0;
    }

    @include small-desktop {
      padding: 20px 24px;
      border: 1px solid color(grey-concrete);
    }
  }

  &__news-block {
    display: flex;
    flex-direction: column;

    @include tablet {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 30px;
    }
  }

  &__head {
    padding-bottom: 15px;
    border-bottom: 1px solid color(grey-whisper);

    @include tablet {
      border: none;
    }
  }

  &__title {
    @include fontMedH3Little;
    margin-bottom: 10px;

    @include tablet {
      @include fontMedH2;
    }

    @include desktop {
      @include fontMed34;
      line-height: normal;
    }
  }

  &__sub-title {
    @include fontCapture(19px);

    @include tablet {
      @include fontRegular15;
    }

    @include desktop {
      @include fontRegular;
    }
  }

  .#{$block}__pagination {
    padding: 10px 0;
  }
}
</style>
