<template>
  <catalogTemplatePage
    v-bind="props"
    @update:page-size="emitUpdatePageSize"
    @update:sort="emitUpdateSort"
    @update:active-page="emitUpdateActivePage"
  >
    <template #header="{ deleteTableRows, onAddClicked, selectedRows }">
      <templatePageHeader
        :has-selected-rows="Boolean(selectedRows.length)"
        :search="search"
        :can-add-rows="canAddRows"
        :can-delete-rows="canDeleteRows"
        :data-selenium-id="dataSeleniumId"
        :search-placeholder="searchPlaceholder"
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
import { UiTableContextMenuTrue } from '@/components/ui/table/context-menu/model.ts';
import { catalogTemplatePage } from '@/components/templates/template-page';
import { FilterType, TemplatePageEvents, Props } from '@/components/templates/template-page/model';
import { templatePageHeader } from '@/components/templates/template-page-header';
import { UiTableSort, UiTableSortEmpty } from '@/components/ui/table/model';

const emit = defineEmits(Object.values(TemplatePageEvents));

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
  emit(TemplatePageEvents.updateSearch, value);
}

function emitUpdatePageSize(size: number) {
  emit(TemplatePageEvents.updatePageSize, size);
}

function emitUpdateSort(sort: UiTableSort | UiTableSortEmpty) {
  emit(TemplatePageEvents.updateSort, sort);
}

function emitUpdateActivePage(page: number) {
  emit(TemplatePageEvents.updateActivePage, page);
}
</script>
