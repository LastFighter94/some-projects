<template>
  <div v-if="serverData">
    <slot
      name="header"
      :products="products"
      :loading="catalogWidgetStore.isLoading"
    />
    <div v-if="showCatalog" :class="b('content')">
      <FilterSidebar />

      <ContentSection />

      <MobileFilterPopup
        v-if="!isDesktop && catalogWidgetStore.showMobileFiltersPopup"
      />
    </div>
    <div v-else-if="showEmpty" :class="b('empty')">Ничего не найдено</div>
  </div>
</template>

<script setup lang="ts">
import isEqual from 'lodash/isEqual';
import { useCatalogWidgetStore } from './store';
import { useStyle } from '~/shared/lib/style.ts';
import ContentSection from './components/content-section/component.vue';
import FilterSidebar from './components/sidebar/component.vue';
import MobileFilterPopup from './components/mobile-filter-popup/component.vue';
import { bannerApi, BannerSlotCode } from '~/entities/banner';

const { b } = useStyle('catalog-widget');

const route = useRoute();
const router = useRouter();

const catalogWidgetStore = useCatalogWidgetStore();

const { isDesktop } = useDevice();

withDefaults(defineProps<{ showEmpty?: boolean }>(), { showEmpty: true });
const emit = defineEmits<{
  (e: 'executedRequest', productCount: number): void;
}>();

const fetchCatalogKey = computed(() => `fetch-catalog-${route.params.id}`);
const products = computed(() => catalogWidgetStore.products);
const showCatalog = computed<boolean>(
  () =>
    !!(catalogWidgetStore.products.length || catalogWidgetStore.facets.length),
);

watch(
  () => route.query,
  async (newQuery, oldQuery) => {
    const { page: newPage, ...newFilters } = newQuery;
    const { page: oldPage, ...oldFilters } = oldQuery;
    const isAppendProducts =
      isEqual(newFilters, oldFilters) &&
      newPage !== oldPage &&
      catalogWidgetStore.isAppendProducts;

    try {
      if (!isAppendProducts) {
        catalogWidgetStore.isLoading = true;
      }
      const { data: clientData } = await catalogWidgetStore.fetchCatalog(route);

      if (!isAppendProducts) {
        catalogWidgetStore.isLoading = false;
      }

      if (clientData) {
        const { needRedirect, validatedQuery } =
          catalogWidgetStore.validateQueryWithFacets(
            route.query,
            clientData?.data?.facets,
          );

        if (needRedirect) {
          await router.replace({ query: validatedQuery });
        } else {
          catalogWidgetStore.setStoreDataFromEndpointResponse(
            route.query,
            clientData,
            isAppendProducts,
          );
          catalogWidgetStore.updateActiveBanners(isAppendProducts);

          if (catalogWidgetStore.isAppendProducts) {
            catalogWidgetStore.setAppendProducts(false);
          }

          emit('executedRequest', products.value.length);
        }
      }
    } catch (e) {
      // TODO: Notification UI Error
      // eslint-disable-next-line no-console
      console.error(e);
    }
  },
);

const { data, error } = await useAsyncData(fetchCatalogKey, async () => {
  const { data } = await catalogWidgetStore.fetchCatalog(route);

  return data;
});

const serverData = data.value;

if (!serverData || error.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Catalog Page Not Found',
    data: {
      error: error.value,
      serverData: serverData || null,
    },
  });
}

if (serverData) {
  const { needRedirect, validatedQuery } =
    catalogWidgetStore.validateQueryWithFacets(
      route.query,
      serverData?.data?.facets,
    );

  if (needRedirect) {
    await navigateTo({ query: validatedQuery });
  } else {
    catalogWidgetStore.setStoreDataFromEndpointResponse(
      route.query,
      serverData,
    );

    if (catalogWidgetStore.isAppendProducts) {
      catalogWidgetStore.setAppendProducts(false);
    }

    const { data: serverBanners } = await useAsyncData(
      `get-banners-${route.params.id}`,
      async () => {
        const defaultQueryParams = {
          page: 1,
          size: 40,
        };
        const categoryId =
          serverData.data && 'id' in serverData.data && serverData.data.id
            ? serverData.data.id
            : '';

        const generalBanners = bannerApi.getAdvancedList({
          ...defaultQueryParams,
          q: BannerSlotCode.BANNER_FOR_CATEGORY_PAGE,
        });
        const bannersForCategory = bannerApi.getAdvancedList({
          ...defaultQueryParams,
          q: BannerSlotCode.BANNER_FOR_CATEGORY_PAGE,
          categoryId,
        });
        const cocktailBanners = bannerApi.getAdvancedList({
          ...defaultQueryParams,
          q: BannerSlotCode.BANNER_WITH_COCKTAIL_FOR_CATEGORY_PAGE,
        });

        return Promise.all([
          generalBanners,
          bannersForCategory,
          cocktailBanners,
        ]);
      },
    );

    if (serverBanners.value?.length) {
      const [generalBanners, bannersForCategory, cocktailBanners] =
        serverBanners.value;

      catalogWidgetStore.bannerState.serverBanners = [
        ...(generalBanners?.list ?? []),
        ...(bannersForCategory?.list ?? []),
      ].sort((a, b) => a.sortIndex - b.sortIndex);
      catalogWidgetStore.bannerState.cocktails = cocktailBanners?.list ?? [];
    }

    await useAsyncData(`banners-init-${route.params.id}`, async () => {
      catalogWidgetStore.resetTotalBannersShown();
      catalogWidgetStore.updateActiveBanners(false);

      // Возвращаем текущее состояние для проброса с SSR на CSR
      return {
        bannerState: catalogWidgetStore.bannerState,
      };
    });

    emit('executedRequest', products.value.length);
  }
}
</script>

<style scoped lang="scss">
$block: catalog-widget;

.#{$block} {
  &__content {
    display: flex;
    overflow: hidden;
  }

  &__empty {
    margin: 20px 40px;

    @include font(h2);
  }
}
</style>
