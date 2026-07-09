<template>
  <catalogTemplatePage
    ref="refCatalogTemplatePage"
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    v-model:sort="filter.sort"
    :table-columns="tableColumns"
    :filter="filter"
    :breadcrumbs="breadcrumbs"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deactivateRows"
    :delete-title="$t('page.users-list.deleteTitle')"
    :mass-delete-title="$t('page.users-list.massDeleteTitle')"
    :table-context-menu="tableContextMenu"
    table-row-key="id"
    can-customize
    @custom-context-menu-event="selectUserForDeactivate"
  >
    <template #header="{ onAddClicked, selectedRows }">
      <usersHeader
        :has-selected-rows="Boolean(selectedRows.length)"
        v-model:value="filter"
        @add="onAddClicked"
        @delete="selectUserForDeactivate(selectedRows)"
        @update:value="(newFilter) => { filter = newFilter }"
      />
    </template>
  </catalogTemplatePage>

  <modalConfirm
    v-if="isDeactivateModalVisible"
    v-model:visible="isDeactivateModalVisible"
    :title="currentDeleteTitle"
    :action-button-name="$t('modal.confirm.deactivate')"
    :action-button-color="FormButtonColors.red"
    @confirm="deactivateUser"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { CancelToken } from 'axios';
import { catalogTemplatePage } from '@/components/templates/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableSort, UiTableSortDirection } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { StatusSettingsDto } from '@/api/generated/oms';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { BreadcrumbItem } from '@/components/ui/breadcrumbs/model.ts';
import { UserStatusBlock } from '@/pages/administration/users-list/item/status-block';
import { UserDto } from '@/api/generated/auth';
import { usersHeader } from '@/pages/administration/users-list/index/header';
import { FormButtonColors, FormButtonViews } from '@/components/form/button/model.ts';
import { UiTableContextMenuProps } from '@/components/ui/table/context-menu/model.ts';
import { modalConfirm } from '@/components/modal/confirm';
import { CatalogTemplatePageInstance } from '@/pages/administration/users-list/model.ts';

const currentUser = ref<StatusSettingsDto & { contextMenuEventId: string } | null>(null);
const currentUsers = ref<StatusSettingsDto[] | null>(null);
const refCatalogTemplatePage = ref<CatalogTemplatePageInstance | null>(null);
const isDeactivateModalVisible = ref(false);

const filter = ref({
  size: UiTablePaginations.ten,
  search: undefined,
  sort: {
    key: 'id',
    direction: UiTableSortDirection.desc,
  },
  filters: {
    active: undefined,
  },
});

const tableColumns:Array<UiTableColumn> = [
  { label: 'ID', field: 'id', width: '40px' },
  {
    label: translate('page.users-list.fio'),
    field: 'firstName',
    sortKey: 'lastName',
    renderField: (row: UserDto) => [row.lastName, row.firstName, row.middleName].filter((name) => name).join(' '),
  },
  { label: translate('page.users-list.login'), field: 'login', sortKey: 'login' },
  {
    label: translate('page.users-list.group'),
    field: 'roles',
    renderField: (row: UserDto) => row.roles?.map((item) => item.comment).join(', '),
    sortKey: 'roles',
  },
  { label: translate('page.users-list.phone'), field: 'phone' },
  {
    label: translate('page.users-list.local'),
    field: 'locales',
    renderField: (row: UserDto) => row.locales?.map((item) => item.baseStoreId).join(', ') || '-',
    visible: false,
  },
  {
    label: translate('page.users-list.activity'),
    field: 'active',
    sortKey: 'active',
    renderComponent: UserStatusBlock,
    width: '200px',
  },
];

const currentDeleteTitle = computed((): string => {
  if (currentUsers.value) {
    return `${translate('page.users-list.massDeleteTitle')} (${currentUsers.value?.length})`;
  }

  return `${translate('page.users-list.deleteTitle')}`;
});

const tableContextMenu = computed<UiTableContextMenuProps>(() => {
  return {
    canEdit: true,
    canDelete: false,
    items: [
      {
        buttonView: FormButtonViews.secondary,
        id: 'deactivate',
        text: translate('page.users-list.deactivate'),
      },
    ],
  };
});

const breadcrumbs: Array<BreadcrumbItem> = [
  { label: translate('page.order-statuses.mainBreadcrumbs'), linkName: RouterNames.administration },
  { label: translate('page.administration.users') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  let desc;
  if ((filter.value.sort as UiTableSort)?.key && (filter.value.sort as UiTableSort).direction === UiTableSortDirection.desc) {
    desc = true;
  }

  return api.auth.user.search({
    page: activePage,
    size: filter.value.size,
    sort: filter.value.sort.key,
    desc,
    filters: {
      q: filter.value.search,
      active: filter.value.filters.active,
    },
  }, {
    cancelToken,
  });
}

async function deactivateRows(rows: StatusSettingsDto | StatusSettingsDto[]) {
  const isArray = Array.isArray(rows);
  const ids: Array<number> = isArray ? rows.map((row) => row.id as number) : [rows.id as number];

  return api.auth.user.changeActive({
    userIds: ids,
    active: false,
  });
}

async function deactivateUser() {
  if (currentUser.value) {
    await deactivateRows(currentUser.value as StatusSettingsDto);
  } else {
    await deactivateRows(currentUsers.value as StatusSettingsDto[]);
  }
  if (refCatalogTemplatePage.value) refCatalogTemplatePage.value.fetchTableData(true);
  isDeactivateModalVisible.value = false;
}

function getRoutePath(row?: StatusSettingsDto) {
  return {
    name: RouterNames.administrationUserListItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}

function selectUserForDeactivate(
  data: (StatusSettingsDto & { contextMenuEventId: string }) | StatusSettingsDto[],
) {
  const isArray = Array.isArray(data);
  if (isArray) {
    currentUsers.value = data as StatusSettingsDto[];
    currentUser.value = null;
  } else {
    currentUser.value = data as StatusSettingsDto & { contextMenuEventId: string };
    currentUsers.value = null;
  }
  isDeactivateModalVisible.value = true;
}
</script>
