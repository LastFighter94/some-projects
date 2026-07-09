<template>
  <UiBreadcrumbs :list="getBreadcrumb" />
  <UiContainer>
    <AlphabetContent
      :title="$t('manufacturer.title')"
      :data="page"
      :search-placeholder="$t('manufacturer.search')"
    />
  </UiContainer>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue';
import { createError, useAsyncData, useRequestURL } from 'nuxt/app';
import { useI18n } from 'vue-i18n';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { AlphabetContent } from '@/features/alphabet/page';
import { routerPath } from '@/router';
import {
  alphabetApi,
  defaultAlphabetPage,
  AlphabetPage,
} from '@/entities/alphabet';
import { useCityStore } from '@/entities/city';
import { CACHE_TIME, seoConfig } from '@/shared/config';

// useRouteCache((helper) => {
//   helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:manufacturer']);
// });

const cityStore = useCityStore();
const pageUrl = useRequestURL();
const { t } = useI18n();
const getBreadcrumb = computed(() => {
  return [
    {
      name: cityStore.mainPageName,
      link: routerPath.index(),
    },
    {
      name: t('manufacturer.breadcrumb'),
    },
  ];
});

const page = reactive({ ...defaultAlphabetPage });
const { data } = await useAsyncData('getAllManufacturers', () =>
  alphabetApi.getAllManufacturers(),
);
const serverData = data.value;

if (!serverData) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
  });
}

Object.keys(serverData).forEach((name) => {
  const key = name as keyof AlphabetPage;
  const item = serverData[key];

  if (key in page && item) {
    // @ts-ignore
    page[key] = item;
  }
});

useSeoMeta(seoConfig.manufacturerPage(pageUrl));
</script>
