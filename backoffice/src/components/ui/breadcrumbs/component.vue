<template>
  <div :class="b()">
    <div
      :class="b('item', {
        active: items.length - 1 === i,
        'without-link': !Boolean(item.linkName),
      })"
      v-for="(item, i) in items"
      :key="i"
      @click="onClick(item)"
    >
      {{ item.label }}

      <uiIcon
        v-if="items.length - 1 !== i"
        :class="b('icon')"
        name="chevron-right"
        :size="12"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRouter } from 'vue-router';
import { useStyle } from '@/utils/style.ts';
import { BreadcrumbItem } from './model';
import { uiIcon } from '@/components/ui/icon';

defineProps({
  /**
   * Хлебные крошки
   */
  items: {
    type: Array as PropType<Array<BreadcrumbItem>>,
    default: () => [],
  },
});

const { b } = useStyle('ui-breadcrumbs');

const router = useRouter();

function onClick(item: BreadcrumbItem) {
  if (item.linkName) {
    router.push({ name: item.linkName });
  }
}
</script>

<style scoped lang="scss">
.ui-breadcrumbs {
  display: flex;

  &__item {
    @include font12;
    position: relative;
    padding-right: 28px;

    &--active {
      @include fontSemi12;

      pointer-events: none;
      padding-right: 0;
    }

    &:not(&--active, &--without-link) {
      cursor: pointer;
      color: color('secondary-gray-4');

      &:hover {
        color: color('tertiary-hover');
      }
    }
  }

  &__icon {
    color: color(secondary-gray-4);
    position: absolute;
    top: 50%;
    right: 8px;
    transform: translateY(-50%);
  }
}
</style>
