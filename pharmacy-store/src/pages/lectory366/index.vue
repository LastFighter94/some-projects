<template>
  <div :class="b()">
    <UiBreadcrumbs :list="getBreadcrumb" />
    <UiContainer>
      <Lectory366Widget />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useCityStore } from '@/entities/city';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';
import { Lectory366Widget } from '@/pages/lectory366/components/widget';

const cityStore = useCityStore();
const getBreadcrumb = computed(() => {
  return [
    {
      name: cityStore.mainPageName,
      link: routerPath.index(),
    },
    {
      name: 'Лекторий',
    },
  ];
});

const { b } = useStyle('lectory366');
</script>

<style scoped lang="scss">
$block: lectory366;

.#{$block} {
}
</style>
