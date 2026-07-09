<template>
  <CatalogPageWidget
    :title-prefix="$t('manufacturer.catalog')"
    @init-page="onInitPage"
  />
</template>

<script setup lang="ts">
import { useRequestURL } from 'nuxt/app';
import { CatalogPageWidget } from '@/features/catalog/page';
import { CACHE_TIME, microMarkupConfig, seoConfig } from '@/shared/config';
import { CatalogPageData } from '@/entities/catalog';

const pageUrl = useRequestURL();
useRouteCache((helper) => {
  helper
    .setMaxAge(CACHE_TIME)
    .setCacheable()
    .addTags(['page:manufacturer-catalog']);
});

function onInitPage(page: CatalogPageData) {
  useHead(microMarkupConfig.catalogPage(page.title, page.products));
  useSeoMeta(seoConfig.manufacturerCatalogPage(pageUrl, page.title));
}
</script>
