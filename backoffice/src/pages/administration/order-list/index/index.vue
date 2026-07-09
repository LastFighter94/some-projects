<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    v-model:sort="filter.sort"
    table-row-key="regionId"
    :table-columns="tableColumns"
    v-model:filter="filter"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :table-context-menu="tableContextMenu"
    can-customize
    @custom-context-menu-event="onEvent"
    @show-context-menu="onShowContextMenu"
  >
    <template #header>
      <orderListHeader
        v-model:value="filter"
        :is-export-loading="isExportLoading"
        @export="onExport"
      />
    </template>
  </catalogTemplatePage>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { CancelToken } from 'axios';
import { useRouter } from 'vue-router';
import { catalogTemplatePage } from '@/components/templates/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableSort, UiTableSortDirection } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { OrderSearchDto, OrderSearchRequest, OrderResponseAllowedActionsEnum, OrderSearchDtoReceivingTypeEnum } from '@/api/generated/oms';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { orderListHeader } from './header';
import { formatDate } from '@/helpers/date.ts';
import { orderStatus } from './order-status';
import { UiTableContextMenuProps, UiTableContextItemMenuProps } from '@/components/ui/table/context-menu/model';
import { statusTypeOptionsByKeys } from '@/pages/administration/model.ts';
import { FormButtonViews } from '@/components/form/button/model';
import { downloadFile } from '@/utils/downloadFile';
import { id } from '@/helpers';
import { getFilterState } from './model';
import { formatCurrency } from '@/helpers/currency.ts';

const router = useRouter();

const currentPage = ref(1);
const isExportLoading = ref(false);
const addHours = 3;

const minus30Days = new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000);

const filter = ref({
  size: UiTablePaginations.forty,
  search: '',
  sort: {
    key: 'createdAt',
    direction: UiTableSortDirection.desc,
  },
  filters: getFilterState({
    createdAt: {
      from: formatDate(minus30Days, 'YYYY-MM-DD'),
      to: '',
    },
  }),
});

const tableContextMenu = computed<UiTableContextMenuProps>(() => {
  return {
    canEdit: false,
    canDelete: false,
    items: [
      {
        buttonView: FormButtonViews.secondary,
        id: 'edit',
        text: 'Редактировать',
      },
      ...dynamicTableContextMenu.value,
    ],
  };
});

const dynamicTableContextMenu = ref<UiTableContextItemMenuProps[]>([]);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.order-list.number'), field: 'number', sortKey: 'number' },
  {
    label: translate('page.order-list.createdAt'),
    field: 'createdAt',
    sortKey: 'createdAt',
    renderField: (row) => {
      return formatDate((row.createdAt as string).replace('Z', ''), 'DD.MM.YYYY HH:mm', (dateDayJs) => {
        return dateDayJs.add(addHours, 'hours');
      });
    },
  },
  { label: translate('page.order-list.price'), field: 'sum', sortKey: 'sum', renderField: (row: OrderSearchDto) => formatCurrency(Number(row.sum)) },
  { label: translate('page.order-list.region'), field: 'region', sortKey: 'region' },
  { label: translate('page.order-list.status'), field: 'status', sortKey: 'status', renderComponent: orderStatus, width: '200px' },
  { label: translate('page.order-list.orderType'), field: 'receivingType', sortKey: 'receivingType', renderField: (row: OrderSearchDto) => statusTypeOptionsByKeys[row.receivingType ?? OrderSearchDtoReceivingTypeEnum.Booking].label },
  { label: translate('page.order-list.clientPlatform'), field: 'clientPlatform', sortKey: 'clientPlatform' },
  { label: translate('page.order-list.storeId'), field: 'store', renderField: (row: OrderSearchDto) => row.store?.name },
  { label: translate('page.order-list.customer'), field: 'customerFio', sortKey: 'customerFio' },
  { label: translate('page.order-list.phone'), field: 'customerPhone', sortKey: 'customerPhone' },
  { label: translate('page.order-list.payment'), field: 'paymentStatus', sortKey: 'paymentStatus' },
];

const searchParams = computed(() => {
  const searchParams:OrderSearchRequest = {
    page: currentPage.value,
    size: filter.value.size,
    // @ts-ignore
    filters: filter.value.filters,
  };

  if ((filter.value.sort as UiTableSort)?.key) {
    searchParams.sort = (filter.value.sort as UiTableSort)?.key;
  }

  if ((filter.value.sort as UiTableSort)?.key && (filter.value.sort as UiTableSort).direction === UiTableSortDirection.desc) {
    searchParams.desc = true;
  }

  return searchParams;
});

async function loadTable(activePage: number, cancelToken?: CancelToken) {
  currentPage.value = activePage;

  return api.administration.orderSearch.findAll(searchParams.value, {
    cancelToken,
  });
}

function getRoutePath(row?: OrderSearchDto) {
  return {
    name: RouterNames.administrationOrderListItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}

async function onExport() {
  isExportLoading.value = true;

  const params: OrderSearchRequest = {
    ...searchParams.value,
    settings: {
      // @ts-ignore
      timeZone: `+0${addHours}:00`,
    },
  };

  // eslint-disable-next-line no-underscore-dangle
  const { data } = await api.administration.orderSearch._export(params, {
    responseType: 'blob',
  });

  downloadFile(data as unknown as File, {
    filename: `orders-${id()}`,
    ext: 'xlsx',
  });

  isExportLoading.value = false;
}

function fetchAllowedActions(id: number) {
  return api.administration.orderSearch.getAllowedActions(id);
}

async function onShowContextMenu(row: OrderSearchDto) {
  dynamicTableContextMenu.value = [];

  const { data } = await fetchAllowedActions(row.id as number);

  const actions = [...data];

  if (actions.includes(OrderResponseAllowedActionsEnum.Cancel)) {
    dynamicTableContextMenu.value.push({
      buttonView: FormButtonViews.secondary,
      id: 'cancel',
      text: 'Отменить',
    });
  }

  if (actions.includes(OrderResponseAllowedActionsEnum.ExtensionStoragePeriod)) {
    dynamicTableContextMenu.value.push({
      buttonView: FormButtonViews.secondary,
      id: 'extend',
      text: 'Продлить срок',
    });
  }
}

async function onEvent(data: OrderSearchDto & { contextMenuEventId: string }) {
  if (data.contextMenuEventId === 'edit') {
    router.push(getRoutePath(data));

    return;
  }

  if (data.contextMenuEventId === 'cancel') {
    await api.administration.orderAction.cancel(Number(data.id));
  }

  if (data.contextMenuEventId === 'extend') {
    await api.administration.orderAction.extStoragePeriod(Number(data.id));
  }

  await onShowContextMenu(data);
  await loadTable(currentPage.value);
}
</script>
