<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    v-model:sort="filter.sort"
    :table-columns="tableColumns"
    :filter="filter"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
    :delete-title="$t('page.clients-list.deleteTitle')"
    :mass-delete-title="$t('page.clients-list.massDeleteTitle')"
    table-row-key="regionId"
    can-customize
  >
    <template #header="{ selectedRows, deleteTableRows }">
      <templatePageHeader
        v-model:search="filter.search"
        :has-selected-rows="selectedRows.length > 0"
        :can-add-rows="false"
        :search-placeholder="$t('page.clients-list.searchPlaceholder')"
        @delete="deleteTableRows"
      />
    </template>
  </catalogTemplatePage>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { CancelToken, AxiosResponse } from 'axios';
import { catalogTemplatePage } from '@/components/templates/template-page';
import { templatePageHeader } from '@/components/templates/template-page-header';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableSortDirection } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { RouterNames } from '@/router/model';
import { UserAdminDto } from '@/api/generated/userAuth';
import { notEmptyString } from '@/helpers';
import api from '@/api';
import { clientBlockedStatus } from '@/pages/administration/shared/client-blocked-status';

const filter = reactive({
  size: UiTablePaginations.ten,
  search: undefined,
  sort: {
    direction: UiTableSortDirection.desc,
    key: 'id',
  },
});

const tableColumns: Array<UiTableColumn> = [
  { label: 'ID', field: 'id' },
  { label: translate('page.clients-list.fio'), field: 'firstName', renderField: getFirstName },
  { label: translate('page.clients-list.phone'), field: 'phone' },
  { label: translate('page.clients-list.local'), field: 'locales', renderField: getLocales },
  {
    label: translate('page.clients-list.blocked'),
    field: 'blocked',
    renderComponent: clientBlockedStatus,
    width: '150px',
  },
];

function getFirstName(row: UserAdminDto) {
  return [row.lastName, row.firstName, row.middleName]
    .filter((name) => name)
    .join(' ');
}

function getLocales(row: UserAdminDto) {
  return row.bs ?? '–';
}

function loadTable(activePage: number, cancelToken: CancelToken) {
  const { size, search: searchText } = filter;
  return api.userAuth.admin.searchUsers(activePage, size, searchText, undefined, undefined, { cancelToken });
}

async function deleteRows(rows: UserAdminDto | UserAdminDto[]) {
  const userIds: string[] = ([] as UserAdminDto[])
    .concat(rows)
    .map((row) => row.id)
    .filter(notEmptyString);

  if (userIds.length === 0) {
    return Promise.reject(new Error('Нет ID для удаления'));
  }

  return userIds.reduce(
    (chain, userId) => chain.then(() => api.userAuth.admin.deleteUserById(userId)),
      Promise.resolve() as Promise<unknown>,
  ) as Promise<AxiosResponse>;
}

function getRoutePath(row?: UserAdminDto) {
  if (row) {
    return {
      name: RouterNames.clientsListItem,
      params: { id: String(row?.id) },
    };
  }

  return {
    name: RouterNames.accessError,
  };
}
</script>
