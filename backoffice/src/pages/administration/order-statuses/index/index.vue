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
    @custom-context-menu-event="onEvent"
  />
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import { useRouter } from 'vue-router';
import { catalogTemplatePage } from '@/pages/administration/shared/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { StatusSettingsDto } from '@/api/generated/oms';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { FormButtonViews } from '@/components/form/button/model';
import { UiTableContextMenuProps } from '@/components/ui/table/context-menu/model';

const router = useRouter();

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.order-statuses.id'), field: 'id' },
  { label: translate('page.order-statuses.name'), field: 'systemName' },
  { label: translate('page.order-statuses.locale'), field: 'locale', renderField: (row: StatusSettingsDto) => row.locale?.baseStoreId },
  { label: translate('page.order-statuses.view'), field: 'clientName' },
  { label: translate('page.order-statuses.nameEng'), field: 'status' },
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

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.administration.status.findPage({
    page: activePage,
    size: filter.size,
  }, {
    cancelToken,
  });
}

async function deleteRows(rows: StatusSettingsDto | StatusSettingsDto[]) {
  const isArray = Array.isArray(rows);

  const id = isArray ? rows[0].id : rows.id;
  // eslint-disable-next-line
  return api.administration.status._delete(id as number);
}

function getRoutePath(row?: StatusSettingsDto) {
  return {
    name: RouterNames.administrationOrderStatusesItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}

function onEvent(data: StatusSettingsDto & { contextMenuEventId: string }) {
  if (data.contextMenuEventId === 'edit') {
    router.push({
      name: RouterNames.administrationOrderStatusesItem,
      params: {
        id: data.id,
      },
    });
  }
}
</script>
