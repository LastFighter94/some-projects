<template>
  <div v-if="totalPages > 1" :class="b({ disabled }, true)">
    <ul :class="b('pages-list')">
      <li
        v-if="page > 1"
        :class="b('arrow-container', { disabled })"
        @click="setPage(page - 1)"
      >
        <UiIcon
          :name="IconName.ARROW_RIGHT_SMALL"
          width="14"
          height="34"
          :class="b('left-icon')"
        />
      </li>

      <template v-for="(item, index) in pageItems" :key="index">
        <li v-if="item === '...'" :class="b('page-item')">
          {{ item }}
        </li>

        <nuxt-link
          v-else
          :to="generatePageLink(item)"
          :class="
            b('page-item', {
              active: page === item,
              clickable: item !== '...',
              disabled,
            })
          "
          @click="setPage(item)"
        >
          {{ item }}
        </nuxt-link>
      </template>

      <li
        v-if="page !== totalPages"
        :class="b('arrow-container', { disabled })"
        @click="setPage(page + 1)"
      >
        <UiIcon :name="IconName.ARROW_RIGHT_SMALL" width="14" height="34" />
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';
import { IconName, UiIcon } from '@/shared/ui/icon';

const props = defineProps({
  page: {
    type: Number,
    default: 1,
  },
  totalPages: {
    type: Number,
    default: 1,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['update:page']);

const { b } = useStyle('ui-table-pagination');

const route = useRoute();

const pageItems = computed(() => {
  const pages: Array<string | number> = [];
  const countPageButtons = 5;

  if (props.totalPages <= 1) {
    return pages;
  }

  // всего страниц очень мало - не будем проглатывать страницы
  if (props.totalPages <= countPageButtons) {
    // eslint-disable-next-line no-plusplus
    for (let i = 1; i <= props.totalPages; i++) {
      pages.push(i);
    }

    // мы где-то вначале
  } else if (props.page <= countPageButtons / 2) {
    // eslint-disable-next-line no-plusplus
    for (let i = 1; i <= countPageButtons - 1; i++) {
      pages.push(i);
    }
    pages.push('...');
    pages.push(props.totalPages);

    // мы где то вконце
  } else if (props.page >= props.totalPages - countPageButtons / 2) {
    pages.push(1);
    pages.push('...');

    // eslint-disable-next-line no-plusplus
    for (
      let i = props.totalPages - (countPageButtons - 2);
      i <= props.totalPages;
      i += 1
    ) {
      pages.push(i);
    }

    // мы где-то в середине
  } else {
    const btnCount = (countPageButtons - 2) / 2;
    let from = 0;
    let to = 0;

    if (btnCount % 2 === 0) {
      from = props.page - btnCount;
      to = props.page + btnCount;
    } else {
      from = props.page - parseInt(String(btnCount), 10);
      to = props.page + parseInt(String(btnCount), 10) + 1;
    }

    pages.push(1);
    pages.push('...');

    // eslint-disable-next-line no-plusplus
    for (let i = from; i < to; i++) {
      pages.push(i);
    }

    pages.push('...');
    pages.push(props.totalPages);
  }

  return pages;
});

function setPage(value: number | string) {
  if (props.disabled || value === '...' || typeof value === 'string') {
    return;
  }

  emit('update:page', value);
}

function generatePageLink(item: string | number) {
  const { page, ...restQuery } = route.query;
  return {
    path: route.path,
    query: {
      ...restQuery,
      ...(item && item !== 1 ? { page: item } : {}),
    },
  };
}
</script>

<style scoped lang="scss">
$block: 'ui-table-pagination';

.#{$block} {
  display: flex;
  justify-content: center;

  &__pages-list {
    list-style-type: none;
    display: flex;
    flex-direction: row;
    column-gap: 8px;
    padding: 0;
    margin: 0;
    user-select: none;
  }

  &__page-item {
    color: color(primary);
    text-decoration: none;

    &--clickable:not(.#{$block}__page-item--disabled) {
      transition: color 0.25s;
      cursor: pointer;
    }
  }

  &__arrow-container {
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: color 0.25s;
  }

  &__left-icon {
    transform: rotate(180deg);
  }
}

.#{$block}--disabled {
  opacity: 0.5;
  cursor: not-allowed;

  .#{$block} {
    &__arrow-container {
      cursor: not-allowed;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__page-item {
      @include fontBoldSmall;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 25px;
      height: 25px;
      border-radius: 4px;
      background-color: color(alabaster);

      @include tablet {
        @include fontBoldRegular;
        width: 40px;
        height: 40px;
      }

      &--clickable:not(.#{$block}__page-item--disabled):hover {
        background-color: #ebebeb;
      }

      &--active,
      &--active:not(.#{$block}__page-item--disabled):hover {
        background-color: color(shamrock);
        color: color(white-light);
      }
    }

    &__arrow-container {
      width: 25px;
      height: 25px;
      border-radius: 4px;
      background-color: color(alabaster);
      color: color(primary);
      overflow: hidden;

      @include tablet {
        width: 40px;
        height: 40px;
      }

      &:not(.#{$block}__arrow-container--disabled):hover {
        background-color: #ebebeb;
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__page-item {
      @include fontMedRegular;
      padding: 0 4px;
      min-width: 24px;
      height: 34px;
      line-height: 34px;
      text-align: center;

      &--active {
        color: color(secondary);
      }
    }

    &__arrow-container {
      width: 34px;
      height: 34px;
      color: color(grey-nobel);
    }
  }
}
</style>
