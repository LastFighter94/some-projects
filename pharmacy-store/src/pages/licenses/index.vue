<template>
  <UiBreadcrumbs :list="getBreadCrumbs" />

  <UiContainer>
    <PharmaceuticalLicenses />
    <PharmacyLicenses v-if="!isDefaultTheme" />
  </UiContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { UiContainer } from '@/shared/ui/blocks/container';
import { PharmacyLicenses } from '@/pages/licenses/components/pharmacy-licenses';
import { PharmaceuticalLicenses } from '@/pages/licenses/components/pharmaceutical-licenses';
import { UiBreadcrumbs, Breadcrumb } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { seoConfig } from '@/shared/config';
import { useCityStore } from '@/entities/city';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const pageUrl = useRequestURL();
const cityStore = useCityStore();
const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: cityStore.mainPageName,
    link: routerPath.index(),
  },
  {
    name: 'Лицензии на осуществление фармацевтической деятельности',
  },
]);

useSeoMeta(seoConfig.licensesPage(pageUrl));
</script>

<style scoped lang="scss"></style>
