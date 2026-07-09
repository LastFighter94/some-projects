<template>
  <Breadcrumbs :list="page.breadcrumbs" include-home />
  <UiContainer>
    <div :class="b(true)">
      <template v-if="page.products.length">
        <div :class="b('aside')">
          <SearchChanged
            :class="b('mobile-search')"
            :initial-query="page.initialQuery"
            :fixed-query="page.fixedQuery"
          />
          <CatalogFilterMenu
            :filter="page.filters"
            :class="b('filter')"
            :is-search-page="true"
            @select-filter="filterHandler.setCheckbox"
            @change-range="filterHandler.setRange"
            @clear-all="filterHandler.clearAll"
          />
          <CatalogFilterMenuMobile
            v-model="filterModal"
            :filter="page.filters"
            :total-products="page.totalProducts"
            :is-loading="isLoading"
            :class="b('filter-mobile')"
            @select-filter="filterHandler.setCheckbox"
          />

          <div :id="adContainerId" :class="b('ya-container')"></div>
        </div>
        <div :class="b('content')">
          <SearchChanged
            :class="b('desktop-search')"
            :initial-query="page.initialQuery"
            :fixed-query="page.fixedQuery"
          />
          <CatalogList
            :products="page.products"
            :view-type="page.viewType"
            :pagination="page.pagination"
            :default-sort="page.sort"
            :is-loading="isLoading"
            @update-page="changePageNum"
            @open-filter="filterModalAction.open"
            @update-sort="setSort"
          />
        </div>
      </template>
      <UiSpinLoader
        v-else-if="isLoading"
        :size="CATALOG_SPINNER_SIZE"
        :class="b('spinner')"
      />
      <div v-else :class="b('text-block')">
        <div :class="b('title')">
          {{
            route.query.text
              ? `${$t('search.title.notAvailable.prefix')} ${route.query.text} ${$t('search.title.notAvailable.postfix')}`
              : $t('search.title.empty')
          }}
        </div>
        <ul :class="b('list')">
          <li>{{ $t('search.tips.notAvailable') }}</li>
          <li>{{ $t('search.tips.correctness') }}</li>
          <li>{{ $t('search.tips.feedback') }}</li>
        </ul>
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { RouteLocationNormalizedLoaded } from 'vue-router';
import { useRequestURL, useRoute, useSeoMeta } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style.ts';
import { CatalogFilterMenu } from '@/features/catalog/filter-menu';
import { UiContainer } from '@/shared/ui/blocks/container';
import { Breadcrumbs } from '@/features/breadcrumbs';
import { CatalogList } from '@/features/catalog/list';
import { useCatalogPage } from '@/entities/catalog';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { CATALOG_SPINNER_SIZE, seoConfig } from '@/shared/config';
import { CatalogFilterMenuMobile } from '@/features/catalog/filter-menu-mobile';
import SearchChanged from '@/pages/search/components/search-changed.vue';

const nuxtApp = useNuxtApp();
const { b } = useStyle('search');
const route: RouteLocationNormalizedLoaded = useRoute();
const pageUrl = useRequestURL();

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const adContainerId = isDefaultTheme
  ? 'adfox_175579944962396156'
  : 'adfox_176468984563666156';

const adsP1 = isDefaultTheme ? 'djuqy' : 'djurq';

const filterModal = ref(false);
const filterModalAction = {
  open() {
    filterModal.value = true;
  },
  close() {
    filterModal.value = false;
  },
};

const {
  watchHandler,
  getPage,
  page,
  isLoading,
  changePageNum,
  filterHandler,
  setSort,
} = useCatalogPage(route, { clearWhenQueryIsEmpty: true });

watch(() => route.query, watchHandler);

if (route.query.text || route.query.discount) {
  await getPage(nuxtApp);
}

watch(
  () => route.query.text,
  (val) => {
    if (val) {
      const value = route.query.text || '*';
      useSeoMeta(seoConfig.searchPage(pageUrl, String(value)));
    }
  },
  { immediate: true },
);

onMounted(() => {
  sendYandexAdEvent({
    adsP1,
    containerId: adContainerId,
  });
});

useSeoMeta(seoConfig.searchPage(pageUrl, String(route.query.text || '*')));
</script>

<style scoped lang="scss">
$block: 'search';

.#{$block} {
  display: flex;
  flex-direction: column;

  @include desktop {
    flex-direction: row;
  }

  &__filter-mobile {
    @include desktop {
      display: none;
    }
  }

  &__mobile-search {
    @include desktop {
      display: none;
    }
  }

  &__desktop-search {
    display: none;

    @include desktop {
      display: block;
    }
  }

  &--spinner {
    flex-direction: column;
  }

  &__content {
    display: flex;
    flex-direction: column;
    width: 100%;
    overflow: hidden;
    margin-bottom: 30px;
  }

  &__text-block {
    margin: 0 auto 20px;
  }

  &__title {
    text-align: center;
    margin-bottom: 20px;
  }

  &__spinner {
    width: 100%;
    color: color(primary);
  }

  &__ya-container {
    margin-top: 24px;

    &:empty {
      display: none;
    }
  }
}

.#{$block}--theme--366 {
  margin-top: 2px;

  @include desktop {
    gap: 35px;
    margin-top: 32px;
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

    &__title {
      @include fontRegularH3;
    }
  }
}

.#{$block}--theme--gz {
  @include desktop {
    gap: 24px;
  }

  .#{$block} {
    &__filter {
      display: none;
      width: 282px;
      min-width: 282px;

      @include desktop {
        display: flex;
      }
    }
  }
}
</style>
