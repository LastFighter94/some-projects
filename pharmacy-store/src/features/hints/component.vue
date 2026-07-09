<template>
  <h3 :class="b('sub-bar-title')">Пример:</h3>
  <NuxtLink
    v-for="(item, index) in hintsList"
    :key="index"
    :to="item.url"
    :class="b('sub-bar-item')"
  >
    {{ item.hint }}
  </NuxtLink>
</template>

<script lang="ts" setup>
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { IHint } from '@/entities/hints/model/server-model';

defineProps({
  hintsList: {
    type: Array as PropType<IHint[]>,
    default: () => [],
  },
});

const { b } = useStyle('search-hints');
</script>

<style scoped lang="scss">
$block: search-hints;

.#{$block} {
  &__sub-bar-title {
    color: color(grey-nobel);
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
  }

  &__sub-bar-item {
    color: color(black-dark);
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    cursor: pointer;
    text-decoration: none;

    @include hover {
      opacity: 0.7;
    }
  }
}
</style>
