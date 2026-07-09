<template>
  <modalDialog
    max-width="1132px"
    :title="$t('page.order-list-item.basicData.history')"
    :loader-status="loadingStatus"
    v-model:visible="localVisible"
    @update:visible="emitVisibleDialog"
  >
    <uiTable
      :class="b('table')"
      :columns="tableColumns"
      :rows="tableRows"
      :show-table-paginator="false"
      @update:row="emitVisibleDialog(false)"
    />

    <div :class="b('footer')">
      <formButton
        @click="emitVisibleDialog(false)"
        :class="b('close-btn')"
        :size="FormButtonSizes.medium"
      >
        Закрыть
      </formButton>
    </div>
  </modalDialog>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { HistoryModalEvents } from './model';
import { modalDialog } from '@/components/modal/dialog';
import { useStyle } from '@/utils/style.ts';
import { translate } from '@/utils/i18n';
import { uiTable } from '@/components/ui/table';
import { UiTableColumn } from '@/components/ui/table/model';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model';
import api from '@/api';
import { useBasicDataStore } from '@/pages/administration/order-list/item/store/basicData';
import { OrderSearchDto } from '@/api/generated/oms';
import { formatDate } from '@/helpers/date';
import { orderLink } from './order-link';
import { formButton } from '@/components/form/button';
import { FormButtonSizes } from '@/components/form/button/model';

const emit = defineEmits(Object.values(HistoryModalEvents));

const { b } = useStyle('history-modal');

const props = defineProps({
  /**
     * v-model:visible
     */
  visible: {
    type: Boolean,
    default: false,
  },
});

const basicDataStore = useBasicDataStore();

const localVisible = ref(props.visible);
const loadingStatus = ref(BlockLoaderStatuses.default);
const items = ref<OrderSearchDto[]>([]);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.order-list-item.basicData.historyDate'), field: 'date' },
  { label: translate('page.order-list-item.basicData.historyNumber'), field: 'number', renderComponent: orderLink },
  { label: translate('page.order-list-item.basicData.historyTotal'), field: 'total' },
  { label: translate('page.order-list-item.basicData.status'), field: 'status' },
];

const tableRows = computed(() => {
  return items.value.map((item) => {
    return {
      ...item,
      date: formatDate(item.createdAt, 'DD.MM.YYYY HH:mm'),
      number: item.number,
      total: `${item.sum} ₽`,
      status: item.status?.description,
    };
  });
});

function emitVisibleDialog(value: boolean) {
  emit(HistoryModalEvents.updateVisible, value);
}

onMounted(async () => {
  try {
    loadingStatus.value = BlockLoaderStatuses.loading;

    const { data } = await api.administration.orderSearch.findAll({
      page: 1,
      size: 9999,
      filters: {
        // @ts-ignore
        customerId: [basicDataStore.data.customer?.customerId],
      },
    });

    items.value = data.items;
  } catch (error) {
    // TODO: видимо здесь нужна другая
    // обработка ошибка нежели ее печать в консоль
    // поэтому пока игнорируем правило линтера
    // eslint-disable-next-line
    console.log(error);
  } finally {
    loadingStatus.value = BlockLoaderStatuses.default;
  }
});
</script>

<style scoped lang="scss">
.history-modal {
  &__footer {
    display: flex;
    gap: 16px;
    justify-content: flex-end;
    margin-top: 32px;
  }
}
</style>
