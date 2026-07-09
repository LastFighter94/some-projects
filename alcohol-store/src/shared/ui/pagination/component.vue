<template>
  <div v-if="totalPages > 1" :class="b(true)">
    <ul :class="b('pages-list')">
      <div v-if="page >= 3" :class="b('left-arrow')" @click="setPage(1)">
        <component :is="SvgIcons.doubleArrowLeft" />
      </div>

      <div v-if="page > 1" :class="b('left-arrow')" @click="setPage(page - 1)">
        <component :is="SvgIcons.arrowLeft" />
      </div>

      <li
        v-for="(item, index) in pageItems"
        :key="index"
        :class="[
          b('page-item'),
          { active: page === item, disabled: item === '...' },
        ]"
        @click="setPage(item)"
      >
        {{ item }}
      </li>

      <div
        v-if="page < totalPages"
        :class="b('right-arrow')"
        @click="setPage(page + 1)"
      >
        <component :is="SvgIcons.arrowRight" />
      </div>

      <div
        v-if="page <= totalPages - 2"
        :class="b('right-arrow')"
        @click="setPage(totalPages)"
      >
        <component :is="SvgIcons.doubleArrowRight" />
      </div>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { SvgIcons } from '~/shared/ui/svg/model';

const props = defineProps<{
  page: number;
  totalPages: number;
}>();

const emit = defineEmits<{
  (e: 'update:page', value: number): void;
}>();

const pageItems = computed(() => {
  const pages: Array<string | number> = [];
  const countPageButtons = 5;

  if (props.totalPages <= countPageButtons) {
    for (let i = 1; i <= props.totalPages; i += 1) {
      pages.push(i);
    }
  } else if (props.page <= countPageButtons / 2) {
    for (let i = 1; i <= countPageButtons - 1; i += 1) {
      pages.push(i);
    }
    pages.push('...');
    pages.push(props.totalPages);
  } else if (props.page >= props.totalPages - countPageButtons / 2) {
    pages.push(1);
    pages.push('...');
    for (
      let i = props.totalPages - (countPageButtons - 2);
      i <= props.totalPages;
      i += 1
    ) {
      pages.push(i);
    }
  } else {
    const offset = Math.floor((countPageButtons - 3) / 2);
    const from = props.page - offset;
    const to = props.page + offset;

    pages.push(1);
    pages.push('...');
    for (let i = from; i <= to; i += 1) {
      pages.push(i);
    }
    pages.push('...');
    pages.push(props.totalPages);
  }

  return pages;
});

function setPage(value: number | string) {
  if (value === '...' || typeof value === 'string') return;
  emit('update:page', value);
}

const { b } = useStyle('ui-pagination');
</script>

<style scoped lang="scss">
$block: 'ui-pagination';

.#{$block} {
  display: flex;
  justify-content: center;
  margin-top: 16px;

  &__pages-list {
    display: flex;
    gap: 8px;
    list-style: none;
    padding: 0;
    margin: 0;
  }

  &__page-item,
  &__left-arrow,
  &__right-arrow {
    width: 50px;
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    border-radius: 8px;
    user-select: none;
    background-color: color(white-tab);
    color: color(text-pr);
    transition:
      background-color 0.2s,
      color 0.2s;

    &:hover {
      background-color: color(bluebell);
      color: color(white);
    }
  }

  &__page-item {
    &.active {
      background-color: color(grey-tab);
      color: white;
    }

    &.disabled {
      pointer-events: none;
      opacity: 0.5;
    }
  }
}
</style>
