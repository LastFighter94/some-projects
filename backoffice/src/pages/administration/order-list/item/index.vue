<template>
  <div :class="b()">
    <blockCoverLoader :visible="isLoading" />

    <div :class="b('back')" @click="onClickBack">
      <uiIcon name="chevron-left" :size="10" />

      {{ $t('page.order-list-item.back') }}
    </div>

    <div :class="b('header')">
      <div :class="b('data')">
        <div :class="b('id')">Заказ № {{ order?.number }} </div>
        <div :class="b('info')">
          <uiIcon name="calendar" :class="b('info-icon')" />
          <div :class="b('info-text')">
            <div :class="b('info-title')">
              {{ $t('page.order-list-item.createdAt') }}
            </div>
            <div :class="b('info-subtitle')">{{ formatDate(order?.createdAt) }} | {{ formatDate(order?.createdAt, 'HH:mm') }}</div>
          </div>
        </div>

        <div :class="b('info')">
          <uiIcon name="credit-card" :class="b('info-icon')" />
          <div :class="b('info-text')">
            <div :class="b('info-title')">
              {{ $t('page.order-list-item.total') }}
            </div>
            <div :class="b('info-subtitle')">{{ totalPrice }}</div>
          </div>
        </div>

        <div :class="b('info')">
          <uiIcon name="shopping-cart" :class="b('info-icon')" />
          <div :class="b('info-text')">
            <div :class="b('info-title')">
              {{ $t('page.order-list-item.source') }}
            </div>
            <div :class="b('info-subtitle')">{{ orderSource }}</div>
          </div>
        </div>
      </div>

      <modalDropdown
        v-if="allowedActions.size"
        width="270px"
        ref="dropdownRef"
      >
        <formButton
          :class="b('actions')"
          :view="FormButtonViews.secondary"
          is-icon-right
          :icon="dropdownRef?.isOpen ? 'chevron-up' : 'chevron-down'"
        >
          {{ $t('page.order-list-item.actions') }}
        </formButton>

        <template #popper>
          <div :class="b('actions-wrapper')">
            <div
              v-if="allowedActions.has(OrderResponseAllowedActionsEnum.ExtensionStoragePeriod)"
              :class="b('actions-item')"
              @click="onClickExtensionStoragePeriod"
            >
              {{ $t('page.order-list-item.extendShelfLife') }}
            </div>
            <div
              v-if="allowedActions.has(OrderResponseAllowedActionsEnum.Cancel)"
              :class="b('actions-item')"
              @click="onClickCancel"
            >
              {{ $t('page.order-list-item.cancel') }}
            </div>
          </div>
        </template>
      </modalDropdown>
    </div>

    <uiTabs
      :tabs="tabs"
      v-model:value="activeTab"
      :class="b('tabs')"
    />

    <component
      v-if="activeTab"
      :is="pages[activeTab]"
      :key="`order-${activeTab}`"
    />
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import { computed, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { uiIcon } from '@/components/ui/icon';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model';
import { modalDropdown } from '@/components/modal/dropdown';
import { useStyle } from '@/utils/style.ts';
import { uiTabs } from '@/components/ui/tabs';
import { TabItem } from '@/components/ui/tabs/model';
import { BasicData } from './basic-data';
import { PaymentData } from './payment-data';
import { CommunicationsData } from './communications-data';
import { CompositionData } from './composition-data';
import { HistoryData } from './history-data';
import { translate } from '@/utils/i18n';
import { useOrderItemStore } from './store';
import { formatDate } from '@/helpers/date.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { OrderResponseAllowedActionsEnum } from '@/api/generated/oms';
import api from '@/api';
import { useBasicDataStore } from './store/basicData';

const { b } = useStyle('order-list-item');

const router = useRouter();
const route = useRoute();
const dropdownRef = ref<InstanceType<typeof modalDropdown> | null>(null);

const orderItemStore = useOrderItemStore();
const basicDataStore = useBasicDataStore();
const { order, isLoading, totalPrice, allowedActions } = storeToRefs(orderItemStore);
const { orderCreatedUserAdmin } = storeToRefs(basicDataStore);

const tabs = computed<TabItem[]>(() => {
  return [
    {
      label: translate('page.order-list-item.basicDataTab'),
      value: 'BasicData',
    },
    {
      label: translate('page.order-list-item.orderComposition'),
      value: 'CompositionData',
    },
    {
      label: translate('page.order-list-item.payment'),
      value: 'PaymentData',
    },
    // {
    //   label: translate('page.order-list-item.communications'),
    //   value: 'CommunicationsData',
    // },
    {
      label: translate('page.order-list-item.history'),
      value: 'HistoryData',
    },
  ];
});

const orderSource = computed(() => {
  if (orderCreatedUserAdmin.value) {
    return `${translate('page.order-list-item.callcenter')}`;
  }

  return `${order.value?.clientPlatform} ${order.value?.locale?.baseStoreId}`;
});

const activeTab = ref(tabs.value[0].value);

const pages: {
  [k: string]: any
} = {
  BasicData,
  PaymentData,
  CommunicationsData,
  CompositionData,
  HistoryData,
};

async function onClickExtensionStoragePeriod() {
  dropdownRef.value?.close();

  await api.administration.orderAction.extStoragePeriod(Number(route.params.id));
  orderItemStore.loadOrder(Number(route.params.id));
}

async function onClickCancel() {
  dropdownRef.value?.close();

  await api.administration.orderAction.cancel(Number(route.params.id));
  orderItemStore.loadOrder(Number(route.params.id));
}

function onClickBack() {
  router.back();
}

watch(() => route.params.id, () => {
  orderItemStore.loadOrder(Number(route.params.id));
}, {
  immediate: true,
});
</script>

<style scoped lang="scss">
.order-list-item {
  &__back {
    @include font12;

    color: color('secondary-gray-4');
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
  }

  &__header {
    display: flex;
    justify-content: space-between;
  }

  &__data {
    display: flex;
    gap: 32px;
    align-items: center;
  }

  &__id {
    @include fontSemi18;
  }

  &__info {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  &__info-icon {
    padding: 6px;
    background-color: color('white');
    border-radius: 4px;
    color: #3D6FED;
  }

  &__info-title {
    @include font12;

    color: color('secondary-gray-4');
  }

  &__info-subtitle {
    @include fontSemi14;
  }

  &__actions-wrapper {
    padding: 8px;
    background: color('white');
    box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.07);
    border-radius: 8px;
  }

  &__actions-item {
    padding: 8px;
    cursor: pointer;
  }

  &__tabs {
    margin-top: 12px;
  }
}
</style>
