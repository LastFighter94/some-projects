<template>
  <div>
    <UiBreadcrumbs :list="getBreadCrumbs" />

    <UiContainer>
      <div>
        <Oferta />
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Oferta } from '@/pages/oferta/components';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { UiContainer } from '@/shared/ui/blocks/container';
import { routerPath } from '@/router';

const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Публичная оферта',
  },
]);
</script>

<style scoped lang="scss"></style>
