<template>
  <client-only>
    <UiBreadcrumbs :list="breadcrumbs" />
    <UiContainer>
      <AlphabetContent
        v-if="cityStore.activeRegion?.regionId"
        :key="cityStore.activeRegion.regionId"
        :title="getTitle"
        :data="page"
        :search-placeholder="$t('pharmacy.searchByMetro')"
      />
    </UiContainer>
  </client-only>
</template>

<script setup lang="ts">
import { reactive, computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { AlphabetContent } from '@/features/alphabet/page';
import { AlphabetPage, defaultAlphabetPage } from '@/entities/alphabet';
import { useCityStore } from '@/entities/city';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { UiContainer } from '@/shared/ui/blocks/container';
import { routerPath } from '@/router';
import { dictionariesApi } from '@/entities/dictionaries';
import { seoConfig } from '@/shared/config';

const cityStore = useCityStore();
const pageUrl = useRequestURL();
const { t } = useI18n();
const title = computed(() => cityStore.activeCityOrRegionDecName);
const metroList = ref<AlphabetPage>(defaultAlphabetPage);
const {
  public: { isGzTheme },
} = useRuntimeConfig();

const getTitle = computed(() => {
  return isGzTheme
    ? `${t('pharmacy.pharmacyWithMetro')} ${title.value}`
    : `${t('pharmacy.pharmaciesIn')} ${title.value}, ${t('pharmacy.splitedByMetro')}`;
});

const breadcrumbs = computed(() => {
  return [
    {
      name: `${t('pharmacy.pharmaciesIn')} ${title.value}`,
      link: routerPath.aptekiMap(),
    },
    {
      name: `${t('pharmacy.pharmacies')} ${t('pharmacy.byMetro').toLowerCase()} в ${title.value}`,
    },
  ];
});

const page = reactive({ ...defaultAlphabetPage });

onMounted(() => {
  getMetro();
});

async function getMetro() {
  metroList.value = (await dictionariesApi.getMetroByRegion(
    cityStore.activeRegion?.regionId,
    true,
  )) as AlphabetPage;

  Object.keys(metroList.value).forEach((name) => {
    const key = name as keyof AlphabetPage;
    const item = metroList.value[key];
    if (key in page && item) {
      // @ts-ignore
      page[key] = item;
    }
  });
}

useSeoMeta(seoConfig.aptekiMetro(pageUrl));
</script>
