<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    table-row-key="regionId"
    :table-columns="tableColumns"
    :filter="filter"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
    :table-context-menu="tableContextMenu"
    :can-select-row="false"
    @custom-context-menu-event="onEvent"
  />
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import { useRouter } from 'vue-router';
import { catalogTemplatePage } from '@/pages/administration/shared/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { StatusModelSettingsDto } from '@/api/generated/oms';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { FormButtonViews } from '@/components/form/button/model';
import { UiTableContextMenuProps } from '@/components/ui/table/context-menu/model';
import { statusMethodOptions, statusTypeOptions } from '@/pages/administration/status-models/item/model.ts';

const router = useRouter();

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.status-models.id'), field: 'id', width: '80px' },
  { label: translate('page.status-models.locale'), field: 'locale', renderField: (row: StatusModelSettingsDto) => row.locale?.baseStoreId },
  { label: translate('page.status-models.method'), field: 'method', renderField: getMethodName },
  { label: translate('page.status-models.type'), field: 'type', renderField: getTypeName },
  { label: translate('page.i13n-cities.activity'), field: 'active', fieldType: UiTableFieldType.chip },
];

const tableContextMenu: UiTableContextMenuProps = {
  canEdit: false,
  canDelete: false,
  items: [
    {
      buttonView: FormButtonViews.primary,
      id: 'edit',
      text: 'Редактировать',
    },
    {
      buttonView: FormButtonViews.secondary,
      id: 'duplicate',
      text: 'Дублировать',
    },
    {
      buttonView: FormButtonViews.secondary,
      id: 'delete',
      text: 'Удалить',
    },
  ],
};

function getMethodName(row: StatusModelSettingsDto) {
  const method = statusMethodOptions.find((mt) => mt.value === row.method);
  return method ? method.label : row.method;
}

function getTypeName(row: StatusModelSettingsDto) {
  const type = statusTypeOptions.find((mt) => mt.value === row.type);
  return type ? type.label : row.type;
}

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.administration.statusModel.findPage1({
    page: activePage,
    size: filter.size,
  }, {
    cancelToken,
  });
}

async function deleteRows(rows: StatusModelSettingsDto | StatusModelSettingsDto[]) {
  const isArray = Array.isArray(rows);

  const id = isArray ? rows[0].id : rows.id;
  // eslint-disable-next-line
  return api.administration.statusModel.delete1(id as number);
}

function getRoutePath(row?: StatusModelSettingsDto) {
  return {
    name: RouterNames.administrationStatusModelItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}

function onEvent(data: StatusModelSettingsDto & { contextMenuEventId: string }) {
  if (data.contextMenuEventId === 'edit') {
    router.push({
      name: RouterNames.administrationStatusModelItem,
      params: {
        id: data.id,
      },
    });
  }
}
</script>
