<template>
  <div :class="b()">
    <blockCoverLoader
      v-if="isLoading"
      :visible="isLoading"
    />

    <div :class="b('container')">
      <div
        v-if="!Object.keys(items).length"
        :class="b('empty')"
      >{{ $t('page.payment-services.empty') }}</div>

      <div :class="b('content')">
        <uiTabs
          :class="b('tabs')"
          v-model:value="activeTab"
          :tabs="viewTabs"
        />

        <uiTable
          :columns="tableColumns"
          :view="UiTableViews.secondary"
          :rows="currentItems"
          :show-table-paginator="false"
          @update:row="onUpdate"
        />
      </div>

      <formButton
        icon="plus"
        :view="FormButtonViews.secondary"
        @click="onClickAdd"
      >{{ $t('page.payment-services.add') }}</formButton>
    </div>
  </div>

  <modalDialog
    v-model:visible="isDeleteModalVisible"
    max-width="540px"
  >
    <div :class="b('modal')">
      <div :class="b('modal-title')">Удалить платежный шлюз?</div>

      <div :class="b('modal-actions')">
        <formButton
          :view="FormButtonViews.tertiary"
          @click="isDeleteModalVisible = false"
        >Отменить</formButton>

        <formButton
          :color="FormButtonColors.red"
          @click="onClickDelete"
        >Удалить</formButton>
      </div>
    </div>
  </modalDialog>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { computed, onMounted, ref } from 'vue';
import { uiBreadcrumbs } from '@/components/ui/breadcrumbs';
import { translate } from '@/utils/i18n.ts';
import { RouterNames, CREATE_MODE } from '@/router/model';
import { useStyle } from '@/utils/style';
import { uiTabs } from '@/components/ui/tabs';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { formButton } from '@/components/form/button';
import { FormButtonViews, FormButtonColors } from '@/components/form/button/model';
import { TabItem } from '@/components/ui/tabs/model';
import { uiTable } from '@/components/ui/table';
import { UiTableColumn, UiTableFieldType, UiTableViews } from '@/components/ui/table/model';
import { PaymentServicesActions } from './actions';
import api from '@/api';
import { PaymentGateDto } from '@/api/generated/payment';
import { modalDialog } from '@/components/modal/dialog';

const router = useRouter();

const { b } = useStyle('payment-services');

const activeTab = ref('');
const isLoading = ref(false);
const isDeleteModalVisible = ref(false);
const deleteItem = ref<PaymentGateDto | null>(null);
const gates = ref<PaymentGateDto[]>([]);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.payment-services.legalEntity'), field: 'legalEntityName' },
  { label: translate('page.payment-services.paymentName'), field: 'name' },
  { label: translate('page.payment-services.shopId'), field: 'shopId' },
  { label: translate('page.payment-services.activity'), field: 'activity', fieldType: UiTableFieldType.checkbox, eventName: 'update:value' },
  { label: translate('page.payment-services.test'), field: 'isHolding', fieldType: UiTableFieldType.checkbox, eventName: 'update:value' },
  { label: '', field: '', renderComponent: PaymentServicesActions, width: '124px' },
];

const viewTabs = computed((): TabItem[] => {
  return Object.keys(items.value).map((item) => {
    return {
      label: item,
      value: item,
    };
  });
});

const items = computed(() => {
  return gates.value.reduce((acc, item) => {
    if (acc[item.locale?.baseStoreId as string]) {
      acc[item.locale?.baseStoreId as string].push(item);
    } else {
      acc[item.locale?.baseStoreId as string] = [item];
    }

    return acc;
  }, {} as Record<string, PaymentGateDto[]>);
});

const currentItems = computed(() => {
  return items.value[activeTab.value];
});

async function onUpdate(value: { field: keyof PaymentGateDto, eventName: string, row: PaymentGateDto }) {
  if (value.eventName === 'update:value') {
    const payload = {
      ...value.row,
      [value.field]: !value.row[value.field],
    };

    await api.payment.paymentGate.updatePaymentGate(value.row.id, payload);

    loadPaymentGates();
  } else if (value.eventName === 'delete') {
    deleteItem.value = value.row;

    isDeleteModalVisible.value = true;
  } else if (value.eventName === 'edit') {
    router.push({
      name: RouterNames.administrationPaymentServicesItem,
      params: {
        id: value.row.id,
      },
    });
  }
}

function onClickAdd() {
  router.push({
    name: RouterNames.administrationPaymentServicesItem,
    params: {
      id: CREATE_MODE,
    },
  });
}

async function onClickDelete() {
  await api.payment.paymentGate.deletePaymentGate(Number(deleteItem.value?.id));

  loadPaymentGates();
}

async function loadPaymentGates() {
  try {
    isLoading.value = true;

    const { data } = await api.payment.paymentGate.getPaymentGates();

    gates.value = data;

    if (!items.value[activeTab.value]) {
      // eslint-disable-next-line prefer-destructuring
      activeTab.value = Object.keys(items.value)[0];
    }
  } catch (error) {
    // TODO: обработать логирование ошибки
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }
}

onMounted(loadPaymentGates);
</script>
<style lang="scss" scoped>
.payment-services {
  &__breadcrumbs {
    margin-bottom: 12px;
  }

  &__title {
    @include fontBold24;

    margin-bottom: 20px;
  }

  &__container {
    padding: 24px;
    box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.07);
    border-radius: 12px;
    background-color: color('white');
  }

  &__empty {
    @include font18;

    margin-bottom: 16px;
  }

  &__content {
    margin-bottom: 24px;
  }

  &__tabs {
    margin-bottom: 24px;
  }

  &__modal {
    text-align: center;
    padding: 56px 8px;
  }

  &__modal-title {
    @include fontBold20;
    margin-bottom: 36px;
  }

  &__modal-actions {
    display: grid;
    grid-template-columns: 140px 140px;
    justify-content: center;
    gap: 32px;
  }
}
</style>
