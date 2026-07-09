<template>
  <div :class="b()">
    <div :class="b('head')">
      <div :class="b('title')">
        {{ title }}
      </div>

      <div :class="b('right-block')">
        <formButton icon="plus" @click="emitCreate">
          {{ $t('block.page-header.create') }}
        </formButton>
        <formButton v-if="showImportButton" icon="download" :view="FormButtonViews.secondary" @click="emitImport">
          {{ $t('block.page-header.importExcel') }}
        </formButton>
      </div>
    </div>
    <div v-if="showSearchInput || $slots.filters" :class="b('filters')">
      <div :class="b('filter-block')">
        <slot name="filters" />
      </div>

      <div v-if="showSearchInput" :class="b('search')">
        <formInput
          icon="search"
          :placeholder="$t('block.page-header.search')"
          v-model:value="localSearch"
          @update:value="emitUpdateSearch"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { formInput } from '@/components/form/input';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { BlockPageHeaderEvents } from '@/components/blocks/page-header/model.ts';

const emit = defineEmits(Object.values(BlockPageHeaderEvents));

const props = defineProps({
  /**
   * v-model:search
   */
  search: {
    type: String,
    default: undefined,
  },
  /**
   * Заголовок страницы
   */
  title: {
    type: String,
    default: '',
  },
  /**
   * Отобразить строку поиска
   */
  showSearchInput: {
    type: Boolean,
    default: true,
  },
  /**
   * Показать кнопку импорта excel
   */
  showImportButton: {
    type: Boolean,
    default: true,
  },
});

const { b } = useStyle('block-page-header');

const localSearch = ref(props.search);

function emitCreate() {
  emit(BlockPageHeaderEvents.create);
}

function emitImport() {
  emit(BlockPageHeaderEvents.import);
}

function emitUpdateSearch(value: string) {
  emit(BlockPageHeaderEvents.updateSearch, value);
}
</script>

<style scoped lang="scss">
.block-page-header {
  &__head,
  &__filters {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    grid-column-gap: 18px;
  }

  &__title {
    @include fontBold24
  }

  &__filters {
    margin-top: 20px;
  }

  &__search {
    flex: 1;
    max-width: 320px;
  }

  &__right-block {
    & > * + * {
      margin-left: 12px;
    }
  }

  &__filter-block {
    display: flex;
    flex: 1;
    flex-direction: row;
    grid-column-gap: 12px;

    & > :deep(div) {
      display: flex;
      flex: 1;
      max-width: 250px;
    }
  }
}
</style>
