<template>
  <div :class="b()">
    <!-- <div :class="b('widget-container')">
      <div :class="b('block-line')">
        <div :class="b('subtitle')">{{ $t('page.payment-data.invoiceNumber') }}</div>
        <div :class="b('value')">0001</div>
      </div>

      <p :class="b('link')" @click="isAccountInfoOpen = true">
        <uiIcon :size="20" name="eye" />
        {{ $t('page.payment-data.viewInvoice') }}
      </p>
    </div> -->

    <div :class="b('widget-container')">
      <h2 :class="b('title')">{{ $t('page.payment-data.paymentHistory') }}</h2>

      <uiTable
        :loading="isLoading"
        :class="b('table')"
        :columns="tableColumns"
        :rows="historyPayments"
        :show-table-paginator="false"
        :view="UiTableViews.secondary"
      />
    </div>

    <modalRightPanel
      v-model:visible="isAccountInfoOpen"
      :title="`${$t('accountInfo.acc')} #000001`"
      ref="refModal"
      max-width="calc(100% - 272px)"
      :view="UiModalRightPanelViews.secondary"
    >
      <template #header-buttons>
        <div :class="b('receipt-refund-stroke')">
          <uiIcon
            :class="b('header-icon')"
            name="receipt-refund"
            :size="24"
          />
          {{ $t('accountInfo.refund') }}
        </div>

        <uiIcon
          :class="b('header-icon')"
          name="printer"
          :size="24"
        />

        <uiIcon
          :class="b('header-icon')"
          name="dots-vertical"
          :size="24"
        />
      </template>
      <PaymentAccountInfo />
    </modalRightPanel>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useStyle } from '@/utils/style';
import { uiIcon } from '@/components/ui/icon';
import { UiTableColumn, UiTableViews } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { uiTable } from '@/components/ui/table';
import { modalRightPanel } from '@/components/modal/right-panel';
import { PaymentAccountInfo } from '@/pages/administration/order-list/item/payment-data/account-info';
import { UiModalRightPanelViews } from '@/components/modal/right-panel/model';
import api from '@/api';
import { useOrderItemStore } from '@/pages/administration/order-list/item/store';
import { InvoiceResponseDto } from '@/api/generated/payment';

const { b } = useStyle('payment-data');

const orderItemStore = useOrderItemStore();
const { order } = storeToRefs(orderItemStore);

const isLoading = ref(false);
const isAccountInfoOpen = ref(false);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.payment-data.legalEntity'), field: 'legalEntity' },
  { label: translate('page.payment-data.legalEntityId'), field: 'legalEntityId' },
  { label: translate('page.payment-data.paymentSum'), field: 'paymentSum' },
  { label: translate('page.payment-data.status'), field: 'status' },
  { label: translate('page.payment-data.paymentAt'), field: 'paymentAt' },
  { label: translate('page.payment-data.created'), field: 'createdAt' },
  { label: translate('page.payment-data.paymentId'), field: 'paymentId' },
  { label: translate('page.payment-data.invoceId'), field: 'invoiceId' },
  { label: translate('page.payment-data.currency'), field: 'currency' },
  { label: translate('page.payment-data.hold'), field: 'isHold', renderField: (row:InvoiceResponseDto) => (row.isHold ? 'Да' : 'Нет') },
  { label: translate('page.payment-data.card'), field: 'cardTitle' },
  { label: translate('page.payment-data.reason'), field: 'reason' },
  { label: translate('page.payment-data.party'), field: 'party' },
  { label: translate('page.payment-data.cardType'), field: 'cardType' },
  { label: translate('page.payment-data.description'), field: 'description' },
  { label: translate('page.payment-data.paymentCreatedAt'), field: 'paymentCreatedAt' },
];

const historyPayments = ref<InvoiceResponseDto[]>([]);

onMounted(async () => {
  try {
    isLoading.value = true;

    const { data } = await api.payment.invoce.getInvoiceByOrderNumber(order.value?.number as string, {
      skipAccessToken: true,
    });

    historyPayments.value = data;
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
$block: payment-data;

.#{$block} {
  padding: 20px 0;

  &__widget-container {
    background: color('white');
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0 0 16px 0 color('black', 0.07);
    margin-bottom: 32px;
  }

  &__block-line {
    display: flex;
    max-width: 484px;
    justify-content: space-between;
    align-items: center;
    flex-shrink: 0;
    align-self: stretch;
    margin-bottom: 24px;
  }

  &__subtitle {
    @include font16;
    color: color('secondary-gray-4');
  }

  &__value {
    @include fontSemi16;
    color: color('primary-black');
  }

  &__link {
    @include fontSemi14;
    line-height: 18px;
    display: flex;
    gap: 6px;
    align-items: center;
    text-decoration: none;
    color: color('primary-blue');

    @include hover {
      color: color('secondary-red');
    }
  }

  &__title {
    @include fontSemi18;
    color: color('primary-black');
    margin: 0 0 30px 0;
  }

  &__header-icon {
    cursor: pointer;

    @include hover {
      opacity: 0.7;
    }
  }

  &__receipt-refund-stroke {
    @include fontBold16;
    line-height: 24px;
    display: flex;
    gap: 4px;
  }
}
</style>
