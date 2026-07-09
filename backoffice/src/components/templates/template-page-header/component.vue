<template>
  <div :class="b()">
    <div :class="b('head')">
      <div :class="b('search')">
        <formInput
          v-if="canSearch"
          icon="search"
          :placeholder="searchPlaceholder"
          data-selenium-id="search-input"
          v-model:value="localSearch"
          @update:value="emitUpdateSearch"
        />
      </div>

      <div :class="b('actions')">
        <slot name="actions" />

        <formButton
          v-if="canAddRows"
          icon="plus"
          :disabled="isDisabledAddButton"
          :data-selenium-id="dataSeleniumId"
          @click="emitAdd"
        >
          {{ addButtonName }}
        </formButton>

        <formButton
          v-if="canDeleteRows"
          :class="b('delete')"
          icon="delete"
          :disabled="!hasSelectedRows"
          :view="FormButtonViews.secondary"
          @click="emitDelete"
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
import { TemplatePageHeaderEvents } from './model';
import { translate } from '@/utils/i18n.ts';

const emit = defineEmits(Object.values(TemplatePageHeaderEvents));

const props = defineProps({
  /**
   * v-model:search
   */
  search: {
    type: String,
    default: undefined,
  },
  /**
   * выбранные поля таблиц
   */
  hasSelectedRows: {
    type: Boolean,
    default: false,
  },
  /**
   * Показывать кнопку удаления
   */
  canDeleteRows: {
    type: Boolean,
    default: true,
  },
  /**
   * Показывать кнопку добавления
   */
  canAddRows: {
    type: Boolean,
    default: true,
  },
  /**
   * Наименование кнопки
   */
  addButtonName: {
    type: String,
    default: translate('page.catalog-shared-template-page.add'),
  },
  /**
   * Задисейблить кнопку
   */
  isDisabledAddButton: {
    type: Boolean,
    default: false,
  },
  /**
   * Атрибут для e2e тестов
   */
  dataSeleniumId: {
    type: String,
    default: '',
    required: false,
  },
  /**
   * canSearch
   */
  canSearch: {
    type: Boolean,
    default: true,
  },
  /**
   * Плейсхолдер строки поиска
   */
  searchPlaceholder: {
    type: String,
    default: translate('page.catalog-shared-template-page.search'),
    required: false,
  },
});

const { b } = useStyle('catalog-page-header');

const localSearch = ref(props.search);

function emitUpdateSearch(value: string) {
  emit(TemplatePageHeaderEvents.updateSearch, value);
}

function emitAdd() {
  emit(TemplatePageHeaderEvents.add);
}

function emitDelete() {
  emit(TemplatePageHeaderEvents.delete);
}
</script>

<style scoped lang="scss">
.catalog-page-header {
  &__head {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    grid-column-gap: 18px;
  }

  &__actions {
    display: flex;
    justify-content: flex-end;
    grid-column-gap: 12px;
  }

  &__search {
    display: flex;
    flex: 1;
    flex-direction: row;
    grid-column-gap: 12px;

    & > :deep(div) {
      display: flex;
      flex: 1;
      max-width: 362px;
    }
  }
}
</style>
