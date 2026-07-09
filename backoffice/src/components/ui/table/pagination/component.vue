<template>
  <div :class="b({ 'two-columns': !showLoadMoreButton })">
    <div v-if="showLoadMoreButton">
      <formButton
        v-if="totalPages > 1"
        :view="FormButtonViews.tertiary"
        :color="FormButtonColors.black"
        :disabled="page >= totalPages"
        @click="setPage(page + 1, true)"
      >
        {{ $t('ui.pagination.loadMore') }}
      </formButton>
    </div>

    <div>
      <div v-if="totalPages > 1" :class="b('pagination', { left: !showLoadMoreButton })">
        <ul :class="b('pages-list')">
          <li
            :class="b('arrow-container', { disabled: page <= 1 })"
            @click="setPage(page - 1)"
          >
            <uiIcon name="chevron-left" :size="20" />
          </li>
          <li
            v-for="(item, index) in pageItems"
            :key="index"
            :class="b('page-item', {
              active: page === item,
              clickable: item !== '...',
            })"
            @click="setPage(item)"
          >
            {{ item }}
          </li>
          <li
            :class="b('arrow-container', { disabled: page === totalPages })"
            @click="setPage(page + 1)"
          >
            <uiIcon name="chevron-right" :size="20" />
          </li>
        </ul>
      </div>
    </div>

    <div :class="b('change-count')">
      <div :class="b('change-count-label')">
        {{ $t('ui.pagination.showCount') }}
      </div>
      <formSelect
        :value="pageSize"
        :options="pageCountOptions"
        @update:value="changePageSize"
        :can-clear="false"
        :searchable="false"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { formButton } from '@/components/form/button';
import { FormButtonColors, FormButtonViews } from '@/components/form/button/model.ts';
import { formSelect } from '@/components/form/select';
import { useStyle } from '@/utils/style.ts';
import { UiTablePaginationEvents, UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { uiIcon } from '@/components/ui/icon';

const emit = defineEmits(Object.values(UiTablePaginationEvents));

const props = defineProps({
  /**
   * Активная страница
   */
  page: {
    type: Number,
    default: 1,
  },
  /**
   * Всего страниц
   */
  totalPages: {
    type: Number,
    default: 1,
  },
  /**
   * По сколько элементов отображать в таблице
   */
  pageSize: {
    type: Number,
    default: UiTablePaginations.ten,
  },
  /**
   * Отображать кнопку - загрузить еще
   */
  showLoadMoreButton: {
    type: Boolean,
    default: true,
  },
});

const { b } = useStyle('ui-table-pagination');

const pageCountOptions = Object.values(UiTablePaginations).map((value) => ({
  label: String(value),
  value: Number(value),
}));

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
  } else if (props.page <= (countPageButtons / 2)) {
    // eslint-disable-next-line no-plusplus
    for (let i = 1; i <= (countPageButtons - 1); i++) {
      pages.push(i);
    }
    pages.push('...');
    pages.push(props.totalPages);

    // мы где то вконце
  } else if (props.page >= props.totalPages - (countPageButtons / 2)) {
    pages.push(1);
    pages.push('...');

    // eslint-disable-next-line no-plusplus
    for (let i = props.totalPages - (countPageButtons - 2); i <= props.totalPages; i++) {
      pages.push(i);
    }

    // мы где-то в середине
  } else {
    const btnCount = ((countPageButtons - 2) / 2);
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

function setPage(page: number | string, loadMore = false) {
  if (page === '...') {
    return;
  }

  emit(UiTablePaginationEvents.updatePage, page, loadMore);
}

function changePageSize(count: number) {
  emit(UiTablePaginationEvents.updatePageSize, count);
}
</script>

<style scoped lang="scss">
$btn-height: 42px;

.ui-table-pagination {
  margin-top: 28px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: flex-end;

  &--two-columns {
    grid-template-columns: 1fr auto;
  }

  &__change-count {
    width: 87px;
  }

  &__change-count-label {
    @include font12;

    color: color(secondary-gray-4);
  }

  &__pagination {
    display: flex;
    justify-content: center;

    &--left {
      justify-content: flex-start;
    }
  }

  &__pages-list {
    list-style-type: none;
    display: flex;
    flex-direction: row;
    grid-column-gap: 2px;
    padding: 0;
    margin: 0;
    user-select: none;
  }

  &__page-item {
    @include font16;

    line-height: $btn-height;
    min-width: $btn-height;
    padding: 0 6px;
    text-align: center;
    box-sizing: border-box;

    &--active {
      @include fontBold16;

      line-height: $btn-height;
      border-radius: 8px;
      background-color: color('white');
      color: color(primary-blue);
      box-shadow: 0 0 2px color('black', 0.05);
    }

    &--clickable {
      transition: color 0.25s;

      @include hover {
        cursor: pointer;
        color: color(primary-blue);
      }
    }
  }

  &__arrow-container {
    width: 40px;
    height: $btn-height;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: color 0.25s;

    &--disabled {
      opacity: 0.5;
      pointer-events: none;
    }

    @include hover {
      color: color(primary-blue);
    }
  }
}
</style>
