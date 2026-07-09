<template>
  <catalogTemplatePage
    v-bind="props"
    @update:search="emitUpdateSearch"
    @update:page-size="emitUpdatePageSize"
    @update:sort="emitUpdateSort"
    @update:active-page="emitUpdateActivePage"
  >
    <template #header="{ deleteTableRows, onAddClicked, selectedRows }">
      <templatePageHeader
        :has-selected-rows="Boolean(selectedRows.length)"
        :placeholder="searchPlaceholder"
        :search="search"
        :can-add-rows="canAddRows"
        :can-delete-rows="canDeleteRows"
        :data-selenium-id="dataSeleniumId"
        @add="onAddClicked"
        @update:search="emitUpdateSearch"
        @delete="deleteTableRows"
      >
        <template #actions>
          <slot name="actions" />
        </template>
      </templatePageHeader>
    </template>
  </catalogTemplatePage>
</template>

<script setup lang="ts" generic="T extends FilterType, K extends Record<string, any>">
import { FilterType, CatalogTemplatePageEvents } from './model';
import { UiTableContextMenuTrue } from '@/components/ui/table/context-menu/model.ts';
import { catalogTemplatePage } from '@/components/templates/template-page';
import { Props } from '@/components/templates/template-page/model';
import { templatePageHeader } from '@/components/templates/template-page-header';
import { UiTableSort, UiTableSortEmpty } from '@/components/ui/table/model.ts';

const emit = defineEmits(Object.values(CatalogTemplatePageEvents));

const props = withDefaults(defineProps<Props<K, T>>(), {
  tableRowKey: 'id',
  search: '',
  dataSeleniumId: 'create-button',
  canAddRows: true,
  canDeleteRows: true,
  tableColumns: () => [],
  tableContextMenu: () => UiTableContextMenuTrue,
});

function emitUpdateSearch(value: string) {
  emit(CatalogTemplatePageEvents.updateSearch, value);
}

function emitUpdatePageSize(size: number) {
  emit(CatalogTemplatePageEvents.updatePageSize, size);
}

function emitUpdateSort(sort: UiTableSort | UiTableSortEmpty) {
  emit(CatalogTemplatePageEvents.updateSort, sort);
}

function emitUpdateActivePage(page: number) {
  emit(CatalogTemplatePageEvents.updateActivePage, page);
}

</script>
