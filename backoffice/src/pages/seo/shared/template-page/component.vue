<template>
  <catalogTemplatePage
    v-bind="props"
  >
    <template #header="{ deleteTableRows, onAddClicked, selectedRows }">
      <templatePageHeader
        :has-selected-rows="Boolean(selectedRows.length)"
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
</script>
