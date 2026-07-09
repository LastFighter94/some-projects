<template>
  <div :class="b()">
    <div :class="b('status')">
      <div :class="b('header')">
        <div :class="b('title')">
          {{ $t('page.order-list-item.basicData.status') }}
        </div>

        <statusSelect
          :value="selectedStatus"
          :options="options"
          :class="b('select')"
          with-hex
        />
      </div>

      <div :class="b('content')">
        <div v-if="orderData?.cancelReason" :class="b('content-item')">
          <div :class="b('content-item-value')"><b>{{ $t('page.order-list-item.basicData.cancelReason') }}</b>: {{ orderData?.cancelReason }}</div>
        </div>
        <div :class="b('content-item')">
          <div :class="b('content-item-key')">
            {{ $t('page.order-list-item.basicData.changed') }}
          </div>
          <div :class="b('content-item-value')">{{ formatDate(orderData?.modifiedAt, 'DD.MM.YYYY HH:mm') }}</div>
        </div>
        <div :class="b('content-item')">
          <div :class="b('content-item-key')">
            {{ $t('page.order-list-item.basicData.created') }}
          </div>
          <div :class="b('content-item-value')">{{ formatDate(orderData?.createdAt, 'DD.MM.YYYY HH:mm') }}</div>
        </div>
      </div>
    </div>
    <div :class="b('payment')">
      <div :class="b('header')">
        <div :class="b('title')">
          {{ $t('page.order-list-item.basicData.payment') }}
        </div>

        <div :class="b('payment-status')">
          <div :class="b('payment-status-key')">
            <uiIcon :class="b('payment-status-icon')" name="clock" />

            {{ basicData.paymentInfo?.status }}
          </div>
          <div :class="b('payment-status-value')">{{ totalPrice }}</div>
        </div>
      </div>

      <div :class="b('content')">
        <div :class="b('content-item')">
          <div :class="b('content-item-key')">
            {{ $t('page.order-list-item.basicData.paymentMethod') }}
          </div>
          <div :class="b('content-item-value')">{{ MappedPaymentMethods[basicData.paymentInfo?.method as keyof typeof MappedPaymentMethods] }}</div>
        </div>
        <div :class="b('content-item')">
          <div :class="b('content-item-key')">
            {{ $t('page.order-list-item.basicData.overpayment') }}
          </div>
          <div :class="b('content-item-value', { green: true })">{{ basicData.paymentInfo?.overpayment }} ₽</div>
        </div>
        <div :class="b('content-item')">
          <div :class="b('content-item-key')">
            {{ $t('page.order-list-item.basicData.remains') }}
          </div>
          <div :class="b('content-item-value', { red: true })">{{ basicData.paymentInfo?.paymentReminder }} ₽</div>
        </div>
      </div>
    </div>
    <div :class="b('customer')">
      <div :class="b('header')">
        <div :class="b('title')">
          {{ $t('page.order-list-item.basicData.customer') }}
        </div>

        <div v-if="fullName" :class="b('content-item-line', { 16: true })">{{ fullName }}</div>
        <div v-if="basicData.customer?.phone" :class="b('content-item-line', { 14: true })">{{ basicData.customer?.phone }}</div>
        <div v-if="basicData.customer?.email" :class="b('content-item-line', { 14: true })">{{ basicData.customer?.email }}</div>
        <div :class="b('history')" @click="isHistoryModalVisible = true">
          <uiIcon :size="16" name="history" />

          {{ $t('page.order-list-item.basicData.history') }}
        </div>
      </div>

      <div :class="b('content')">
        <div :class="b('customer-data')">
          <div :class="b('title')">
            {{ $t('page.order-list-item.basicData.recipient') }}
          </div>

          <div :class="b('customer-actions')">
            <uiIcon :size="20" :class="b('customer-actions-icon')" name="phone" />
            <uiIcon :size="20" :class="b('customer-actions-icon')" name="mail" />
            <uiIcon :size="20" :class="b('customer-actions-icon')" name="pencil" />
          </div>
        </div>

        <div v-if="fullName" :class="b('content-item-line', { 16: true })">{{ fullName }}</div>
        <div v-if="basicData.customer?.phone" :class="b('content-item-line', { 14: true })">{{ basicData.customer?.phone }}</div>
        <div v-if="basicData.customer?.email" :class="b('content-item-line', { 14: true })">{{ basicData.customer?.email }}</div>
      </div>
    </div>
    <div :class="b('delivery')">
      <div :class="b('header')">
        <div :class="b('title')">
          {{ $t('page.order-list-item.basicData.method') }}
        </div>
      </div>

      <div :class="b('content')">
        <div v-if="receivingMethod" :class="b('delivery-item')">
          <div :class="b('delivery-item-key')">
            {{ $t('page.order-list-item.basicData.method') }}
          </div>
          <div :class="b('delivery-item-value')">{{ receivingMethod }}</div>
        </div>
        <div v-if="receivingType" :class="b('delivery-item')">
          <div :class="b('delivery-item-key')">
            {{ $t('page.order-list-item.basicData.type') }}
          </div>
          <div :class="b('delivery-item-value')">{{ receivingType }}</div>
        </div>
        <div v-if="basicData.deliveryDetails?.carrier" :class="b('delivery-item')">
          <div :class="b('delivery-item-key')">
            {{ $t('page.order-list-item.basicData.counterparty') }}
          </div>
          <div :class="b('delivery-item-value')">{{ basicData.deliveryDetails?.carrier }}</div>
        </div>
        <div v-if="basicData.deliveryDetails?.status" :class="b('delivery-item')">
          <div :class="b('delivery-item-key')">
            {{ $t('page.order-list-item.basicData.status') }}
          </div>
          <div :class="b('delivery-item-value')">{{ basicData.deliveryDetails?.status }}</div>
        </div>
        <div v-if="basicData.deliveryDetails?.pickupPoint?.address" :class="b('delivery-item')">
          <div :class="b('delivery-item-key')">
            {{ $t('page.order-list-item.basicData.pickupPoint') }}
          </div>
          <div :class="b('delivery-item-value')">{{ basicData.deliveryDetails?.pickupPoint?.address }}</div>
        </div>
        <div v-if="basicData.deliveryDetails?.trackingURL" :class="b('delivery-item')">
          <div :class="b('delivery-item-key')">
            {{ $t('page.order-list-item.basicData.trackingURL') }}
          </div>
          <div :class="b('delivery-item-value')">{{ basicData.deliveryDetails?.trackingURL}}</div>
        </div>
        <div v-if="basicData.deliveryDetails?.courierPhone || basicData.deliveryDetails?.courierFio" :class="b('delivery-item')">
          <div :class="b('delivery-item-key')">
            {{ $t('page.order-list-item.basicData.courier') }}
          </div>
          <div :class="b('delivery-item-value')">{{ basicData.deliveryDetails?.courierFio }} <br> {{ basicData.deliveryDetails?.courierPhone }}</div>
        </div>

        <div :class="b('delivery-item')">
          <div :class="b('delivery-item-key')">
            {{ dateLabel }}
          </div>
          <div :class="b('delivery-item-value')">{{ shippingTime }}</div>
        </div>
        <div v-if="orderData?.storagePeriod" :class="b('delivery-item')">
          <div :class="b('delivery-item-key')">
            {{ $t('page.order-list-item.basicData.shelfLife') }}
          </div>
          <div :class="b('delivery-item-value')">{{ storagePeriod }}</div>
        </div>
        <div v-if="timeValue" :class="b('delivery-item')">
          <div :class="b('delivery-item-key')">
            {{ timeLabel }}
          </div>
          <div :class="b('delivery-item-value')">{{ timeValue }}</div>
        </div>
        <div :class="b('delivery-item')">
          <div :class="b('delivery-item-key')">
            {{ $t('page.order-list-item.basicData.address') }}
          </div>
          <div v-if="address" :class="b('delivery-item-value', { map: true })">
            <span>
              {{ address }}
            </span>
            <uiIcon
              name="location-marker"
              :size="24"
              :class="b('marker')"
              @click="isMapModalVisible = true"
            />
          </div>
        </div>
        <div :class="b('delivery-item')">
          <div :class="b('delivery-item-key')">
            {{ $t('page.order-list-item.basicData.warehouse') }}
          </div>
          <div :class="b('delivery-item-value')">{{ warehouse }}</div>
        </div>
        <div v-if="orderData?.ofdReceiptUrl" :class="b('delivery-item')">
          <a
            :class="b('delivery-item-key', {
              link: true,
            })"
            :href="orderData?.ofdReceiptUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ $t('page.order-list-item.basicData.receiptUrl') }}
          </a>
        </div>
      </div>
    </div>
    <div :class="b('comment')">
      <div :class="b('header')">
        <template v-if="orderData?.deliveryDetails?.comment">
          <div :class="b('title')">
            {{ $t('page.order-list-item.basicData.commentUser') }}
          </div>

          <div class="comment-item">{{ orderData?.deliveryDetails?.comment }}</div>
        </template>

        <div v-if="orderData?.deliveryDetails?.comment" :class="b('separator')" />

        <div :class="b('title')">
          {{ $t('page.order-list-item.basicData.comment') }}

          <uiIcon :size="20" :class="b('comment-icon')" name="pencil" @click="onClickEditComment" />
        </div>

        <template v-if="orderData?.comments?.length && !isCommentEdited">
          <div
            v-for="(item, i) in orderData?.comments"
            :key="i"
            :class="b('comment-item')"
          >
            {{ item.body }}
          </div>
        </template>

        <div v-else-if="!orderData?.comments?.length" :class="b('comment-empty')">
          {{ $t('page.order-list-item.basicData.commentEmpty') }}
        </div>

        <formTextarea
          v-if="!orderData?.comments?.length || isCommentEdited"
          v-model:value="comment"
          :class="b('textarea')"
          :placeholder="$t('page.order-list-item.basicData.commentPlaceholder')"
          @blur="onCreateComment"
        />
      </div>
    </div>

    <div v-if="orderCreatedUserAdmin" :class="b('operator')">
      <div :class="b('title')">
        {{ $t('page.order-list-item.basicData.callcenterData') }}
      </div>

      <div :class="b('operator-item')">{{ orderCreatedUserAdminFullName }}</div>
    </div>
  </div>

  <HistoryModal
    v-if="isHistoryModalVisible"
    v-model:visible="isHistoryModalVisible"
  />

  <MapModal
    v-if="isMapModalVisible"
    v-model:visible="isMapModalVisible"
    :data="mapData"
  />

  <CancelModal
    v-if="isCancelModalVisible"
    v-model:visible="isCancelModalVisible"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useStyle } from '@/utils/style.ts';
import { statusSelect } from '@/pages/catalog/shared/status-select';
import { uiIcon } from '@/components/ui/icon';
import { formTextarea } from '@/components/form/textarea';
import { HistoryModal } from './history-modal';
import { MapModal } from './map-modal';
import { CancelModal } from './cancel-modal';
import { useBasicDataStore } from '@/pages/administration/order-list/item/store/basicData';
import { useOrderItemStore } from '@/pages/administration/order-list/item/store';
import { formatDate } from '@/helpers/date.ts';
import { NumberSettingsDtoMethodEnum, OrderAdminDtoReceivingMethodEnum, OrderAdminDtoReceivingTypeEnum } from '@/api/generated/oms';
import { translate } from '@/utils/i18n';
import { MappedPaymentMethods } from './model';
import api from '@/api';

const { b } = useStyle('basic-data');

const basicDataStore = useBasicDataStore();
const orderItemStore = useOrderItemStore();

const isHistoryModalVisible = ref(false);
const isMapModalVisible = ref(false);
const isCancelModalVisible = ref(false);

const { data: basicData, fullName, receivingMethod, receivingType, orderCreatedUserAdmin } = storeToRefs(basicDataStore);
const { order: orderData, totalPrice } = storeToRefs(orderItemStore);

const comment = ref('');
const isCommentEdited = ref(false);

const options = computed(() => {
  return [basicData.value.status].map((item) => {
    return {
      label: item?.description ?? '',
      value: item?.code ?? '',
      textColor: item?.fontColor ?? '#fff',
      bgColor: item?.backgroundColor ?? '#000',
      borderColor: item?.fontColor ?? '#fff',
      icon: item?.icon,
    };
  });
});

const timeLabel = computed(() => {
  if (NumberSettingsDtoMethodEnum.Delivery === orderData.value?.receivingMethod) {
    return translate('page.order-list-item.basicData.time');
  }

  return translate('page.order-list-item.basicData.timeWorkPharmacy');
});

const timeValue = computed(() => {
  if (orderData.value?.receivingMethod === OrderAdminDtoReceivingMethodEnum.Delivery) {
    return `${orderData.value?.deliveryDetails?.start ? `c ${formatDate(orderData.value?.deliveryDetails?.start, 'HH:mm')}` : ''} ${orderData.value?.deliveryDetails?.end ? `до ${formatDate(orderData.value?.deliveryDetails?.end, 'HH:mm')}` : ''}`.trim();
  }

  return basicData.value.pickupDetails?.workTime;
});

const dateLabel = computed(() => {
  if (orderData.value?.receivingType === OrderAdminDtoReceivingTypeEnum.Booking) {
    return translate('page.order-list-item.basicData.datePickup');
  }

  return translate('page.order-list-item.basicData.date');
});

const shippingTime = computed(() => {
  if (orderData.value?.receivingType === OrderAdminDtoReceivingTypeEnum.Booking) {
    return `через ${orderData.value?.shippingTime}`;
  }

  if (orderData.value?.receivingMethod === OrderAdminDtoReceivingMethodEnum.Delivery) {
    return `${formatDate(orderData.value?.deliveryDetails?.start, 'DD.MM.YYYY')}`;
  }

  return orderData.value?.shippingTime;
});

const address = computed(() => {
  if (orderData.value?.receivingMethod === OrderAdminDtoReceivingMethodEnum.Delivery) {
    const { address, entrance, floor, apartment } = basicData.value.deliveryDetails ?? {};

    return `${address} ${entrance ? `${translate('page.order-list-item.basicData.entrance')} ${entrance}` : ''} ${floor ? `${translate('page.order-list-item.basicData.floor')} ${floor}` : ''} ${apartment ? `${translate('page.order-list-item.basicData.apartment')} ${apartment}` : ''}`;
  }

  return basicData.value.pickupDetails?.address;
});

const selectedStatus = computed(() => {
  return basicDataStore.data.status?.code;
});

const storagePeriod = computed(() => {
  return formatDate(orderData.value?.storagePeriod, 'DD.MM.YYYY');
});

const mapData = computed(() => {
  const { address = '', longitude = 0, latitude = 0 } = NumberSettingsDtoMethodEnum.Pickup === orderData.value?.receivingMethod ? (orderData.value?.pickupDetails ?? {}) : (orderData.value?.deliveryDetails ?? {});

  return {
    label: address,
    longitude,
    latitude,
  };
});

const warehouse = computed(() => {
  return orderData.value?.deliveryDetails?.store?.id ?? orderData.value?.pickupDetails?.store?.id ?? orderData.value?.pickupDetails?.locationId;
});

const orderCreatedUserAdminFullName = computed(() => {
  const fullName = [orderCreatedUserAdmin.value?.firstName, orderCreatedUserAdmin.value?.middleName, orderCreatedUserAdmin.value?.lastName].filter((name) => name).join(' ');

  return fullName;
});

async function onCreateComment() {
  if (!comment.value) {
    return;
  }

  await api.administration.orderComments.createComment(orderData.value?.id as number, {
    body: comment.value,
  });

  await orderItemStore.loadOrder(orderData.value?.id as number);

  comment.value = '';

  isCommentEdited.value = false;
}

function onClickEditComment() {
  isCommentEdited.value = true;

  comment.value = orderData.value?.comments?.[0].body ?? '';
}
</script>

<style scoped lang="scss">
.basic-data {
  padding-top: 20px;
  display: grid;
  gap: 16px;
  grid-template-areas:
  "a b c"
  "d d c"
  "d d e"
  "d d f";

  &__status {
    grid-area: a;
  }

  &__payment {
    grid-area: b;
  }

  &__customer {
    grid-area: c;
  }

  &__delivery {
    grid-area: d;
  }

  &__comment {
    grid-area: e;
  }

  &__opeator {
    grid-area: f;
  }

  &__status, &__payment,
  &__customer, &__delivery,
  &__comment, &__operator {
    background-color: color('white');
    border-radius: 8px;
  }

  &__header {
    padding: 20px;
    padding-bottom: 16px;
  }

  &__header + &__content {
    border-top: 1px solid color('secondary-gray-2');
  }

  &__content {
    padding: 20px;
    padding-top: 16px;
  }

  &__title {
    @include fontSemi18;

    display: flex;
    justify-content: space-between;
  }

  &__select {
    margin-top: 8px;
  }

  &__content-item {
    display: flex;
    justify-content: space-between;

    &:not(:last-child) {
      margin-bottom: 16px;
    }
  }

  &__content-item-key {
    color: color('secondary-gray-4');
  }

  &__content-item-value {
    &--red {
      color: color('secondary-red');
    }

    &--green {
      color: color('secondary-green');
    }
  }

  &__payment-status {
    @include fontSemi14;

    display: flex;
    justify-content: space-between;
    margin-top: 16px;
  }

  &__payment-status-key {
    display: flex;
    gap: 4px;
    color: color('accent-yellow');
  }

  &__content-item-line {
    &:not(:last-child) {
      margin-bottom: 12px;
    }

    &--14 {
      @include fontSemi14;
    }

    &--16 {
      @include fontSemi16;

      margin-top: 16px;
    }
  }

  &__history {
    @include fontSemi12;

    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 2px;
    color: color('primary-blue');
  }

  &__customer-data {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__customer-actions {
    display: flex;
    color: color('primary-blue');
    gap: 8px;
  }

  &__customer-actions-icon {
    cursor: pointer;
    padding: 4px;
  }

  &__comment-empty {
    @include font16;

    margin-top: 8px;
    color: color('secondary-gray-4');
  }

  &__textarea {
    margin-top: 24px;
  }

  &__delivery-item {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 60px;

    &:not(:last-child) {
      margin-bottom: 16px;
    }
  }

  &__delivery-item-key {
    color: color('secondary-gray-4');

    &--link {
      color: color('primary-blue');
      font-size: 16px;
    }
  }

  &__delivery-item-value {
    @include fontSemi16;

    color: color('black');

    &--map {
      display: grid;
      grid-template-columns: 1fr 24px;
      grid-column-gap: 8px;
    }
  }

  &__marker {
    color: color('primary-blue');

    @include hover {
      color: color('tertiary-hover');
    }
  }

  &__comment-item {
    max-width: 400px;
    font-weight: 400;
    line-height: 24px;
    margin-top: 8px;
  }

  &__separator {
    width: 100%;
    height: 1px;
    background-color: color('secondary-gray-6');
    margin: 10px 0;
  }

  &__comment-icon {
    cursor: pointer;
    color: color('primary-blue');
  }

  &__operator {
    padding: 20px;
  }

  &__operator-item {
    margin-top: 8px;
  }
}
</style>
