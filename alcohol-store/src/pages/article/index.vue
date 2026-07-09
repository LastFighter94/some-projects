<template>
  <div :class="b()">
    <UiContainer>
      <ArticleWidget />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { UiContainer } from '~/shared/ui/blocks/container';

import { ArticleWidget } from '~/pages/article/components/widget';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('article');
</script>

<style scoped lang="scss">
$block: 'article';

.#{$block} {
  &__breadcrumbs {
    display: none;

    @include tablet {
      display: block;
      margin-top: 32px;
    }
  }
}
</style>
