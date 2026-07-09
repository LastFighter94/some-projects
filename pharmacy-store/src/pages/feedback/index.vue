<template>
  <div :class="b()">
    <UiBreadcrumbs :list="getBreadcrumb" />
    <UiContainer>
      <FeedbackWidget />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { FeedbackWidget } from '@/pages/feedback/components/widget';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';

const cityStore = useCityStore();

const getBreadcrumb = computed(() => {
  return [
    {
      name: cityStore.mainPageName,
      link: routerPath.index(),
    },
    {
      name: 'Обратная связь',
    },
  ];
});

const { b } = useStyle('feedback');
</script>

<style scoped lang="scss">
$block: feedback;

.#{$block} {
}
</style>
