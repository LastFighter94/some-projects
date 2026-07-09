<template>
  <div :class="b()">
    <uiTable
      :class="b('table')"
      :columns="tableColumns"
      :rows="tableRows"
      :show-table-paginator="false"
      :view="UiTableViews.secondary"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useStyle } from '@/utils/style';
import { uiTable } from '@/components/ui/table';
import { UiTableColumn, UiTableViews } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n';
import api from '@/api';
import { StatusHistory } from '@/api/generated/oms';
import { formatDate } from '@/helpers/date';
import { orderStatus } from '@/pages/administration/order-list/index/order-status';

const { b } = useStyle('history-data');

const route = useRoute();

const isLoading = ref(false);
const items = ref<StatusHistory[]>([]);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.order-list-item.history-data.date'), field: 'date' },
  { label: translate('page.order-list-item.history-data.action'), field: 'action' },
  { label: translate('page.order-list-item.history-data.author'), field: 'author' },
  { label: translate('page.order-list-item.history-data.status'), field: 'status', renderComponent: orderStatus },
];

const tableRows = computed(() => {
  return items.value.map((item) => {
    return {
      date: formatDate(item.createdAt, 'DD.MM.YYYY HH:mm'),
      action: 'Действие',
      author: 'Автор изменений',
      status: item.target,
    };
  });
});

onMounted(async () => {
  try {
    isLoading.value = true;

    const { data } = await api.administration.orderSearch.getStatusHistory(Number(route.params.id));

    items.value = data;
  } catch (error) {
    // TODO: обработать логирование ошибки
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped lang="scss">
.history-data {
  margin: 20px 0;
  background-color: color('white');
  box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.07);
  border-radius: 8px;
  padding: 24px;
}
</style>
