<template>
  <div :class="b(true)">
    <UiBreadcrumbs :list="getBreadCrumbs" />
    <UiContainer>
      <div :class="b('page')">
        <div :class="b('title')">Акции и спецпредложения</div>
        <div :class="b('content')">
          <div v-if="isLoading" :class="b('spinner')">
            <UiSpinLoader :size="CATALOG_SPINNER_SIZE" />
          </div>
          <PromotionItem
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
import { PromotionItem } from './components/promo-item';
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
import { promotionApi, PromotionItemData } from '@/entities/promotion';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { usePagination } from '@/app/api/lib/pagination';
import { useCityStore } from '@/entities/city';

// useRouteCache((helper) => {
//   helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:promotions']);
// });

const cityStore = useCityStore();
const pageUrl = useRequestURL();
const route = useRoute();
const routerManager = routerPathContext({ cityPrefix: cityStore.cityPrefix });

const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: cityStore.mainPageName,
    link: routerManager.index(),
  },
  {
    name: 'Акции',
  },
]);

const { page, pagination, isLoading, watchHandler, getPage } =
  usePagination<PromotionItemData>('getListPromotions', () =>
    promotionApi.getList({
      page: getQueryValue('number', route.query.page),
      size: MAX_NUM_ARTICLES_PER_PAGE,
    }),
  );

function onChangePage(newPage: number) {
  navigateTo(routerManager.promotion({ ...route.query, page: newPage }));
}

watch(() => route.query, watchHandler);

getPage();

useSeoMeta(seoConfig.promotionListPage(pageUrl));

const { b } = useStyle('promotions');
</script>

<style scoped lang="scss">
$block: 'promotions';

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
    padding: 0 10px 15px;

    @include tablet {
      padding: 0;
    }
  }

  .#{$block}__title {
    @include fontMedH3Little;
    margin-bottom: 25px;

    @include tablet {
      @include fontMed34;
      margin-bottom: 40px;
    }
  }

  .#{$block}__content {
    display: grid;
    grid-template-columns: 1fr;
    grid-gap: 25px;

    @include small-tablet {
      grid-template-columns: repeat(2, 1fr);
    }
    @include tablet {
      grid-template-columns: repeat(3, 1fr);
      grid-gap: 40px 25px;
    }
    @include small-desktop {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  .#{$block}__pagination {
    padding: 10px 0;
    border-top: 1px solid color(grey-concrete);
  }
}
</style>
