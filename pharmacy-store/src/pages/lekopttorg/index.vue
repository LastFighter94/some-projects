<template>
  <div :class="b()">
    <UiBreadcrumbs :list="getBreadcrumb" />
    <UiContainer>
      <LekopttorgWidget />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';
import { LekopttorgWidget } from '@/pages/lekopttorg/components/widget';

const cityStore = useCityStore();

const getBreadcrumb = computed(() => {
  return [
    {
      name: cityStore.mainPageName,
      link: routerPath.index(),
    },
    {
      name: 'Акции сети ЛекОптТорг',
    },
  ];
});

const { b } = useStyle('lekopttorg');
</script>

<style scoped lang="scss">
$block: 'lekopttorg';

.#{$block} {
}
</style>
