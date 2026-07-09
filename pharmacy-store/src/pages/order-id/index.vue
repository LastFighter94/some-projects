<template>
  <client-only>
    <UserLayout
      :breadcrumbs="breadcrumbs"
      :page-title="`${$t('myOrders.order')} №${currentOrder?.number}`"
      :center-block-max-width="isDefaultTheme ? 'none' : '730px'"
    >
      <div v-if="currentOrder" :class="b(true)">
        <NuxtLink :to="routerPath.myOrders()" :class="b('back-link')">
          <UiIcon
            :name="IconName.ARROW_RIGHT"
            width="16"
            height="10"
            :class="b('arrow-icon')"
          />

          {{ $t('common.back') }}
        </NuxtLink>

        <h1 :class="b('title')">
          {{ $t('myOrders.order') }} №{{ currentOrder.number }},
          {{ currentOrder.createdAt ? formatDate(currentOrder.createdAt) : '' }}
        </h1>

        <div :class="b('status')">
          <div
            v-if="currentOrder.status?.code === OrderStatusCode.CANCELED"
            :class="b('canceled-icon')"
          >
            <UiIcon :name="IconName.CROSS" width="16" height="16" />
          </div>
          <UiIcon
            v-else-if="isGzTheme"
            :name="IconName.CLOCK"
            width="26"
            height="26"
            :class="b('ready-to-get-icon')"
          />
          {{
            currentOrder.status?.code === OrderStatusCode.READY &&
            currentOrder.deliveryDetails?.end
              ? `${$t('myOrders.awaitingReceiptBefore')} ${formatDate(currentOrder?.deliveryDetails?.end)}`
              : currentOrder?.status?.code
                ? currentOrder?.status?.description ||
                  currentOrder?.status?.code
                : ''
          }}

          <FormButton
            v-if="isVisiblePayOnline"
            :class="b('makePay')"
            @click="payOnline"
          >
            {{ $t('myOrders.makePay') }}
          </FormButton>
          <UiSpinLoader v-if="isLoading" :class="b('spinner')" />
          <p v-if="hasError && !isLoading">
            Произошла ошибка. Пожалуйста, попробуйте позже.
          </p>
        </div>

        <div :class="b('controls')">
          <FormButton
            v-if="hasAllowedActions(AllowedActions.CANCEL)"
            :style-type="ButtonStyle.BORDER"
            :class="b('button-cancel')"
            @click="isCancelModalVisible = true"
          >
            {{ $t('myOrders.cancelOrder') }}
          </FormButton>

          <FormButton
            v-if="hasAllowedActions(AllowedActions.EXTENSION_STORAGE_PERIOD)"
            :style-type="
              isDefaultTheme ? ButtonStyle.BORDER : ButtonStyle.FILLED
            "
            :class="b('button')"
            @click="onClickExtendShelfLife"
          >
            {{ $t('myOrders.extendShelfLife') }}
          </FormButton>

          <FormButton
            v-if="
              currentOrder.status?.code === OrderStatusCode.COMPLETED &&
                currentOrder.ofdReceiptUrl
            "
            :style-type="ButtonStyle.BORDER"
            :class="b('button')"
            @click="viewReceipt"
          >
            {{ $t('myOrders.elReceipt') }}
          </FormButton>

          <FormButton
            v-if="
              currentOrder.status?.code === OrderStatusCode.CANCELED ||
                currentOrder.status?.code === OrderStatusCode.COMPLETED
            "
            :class="b('button')"
            @click="repeatOrder"
          >
            {{ $t('myOrders.repeatOrder') }}
          </FormButton>
        </div>

        <div :class="b('info-user-container', { separated: true })">
          <template v-if="currentOrder.customer?.firstName">
            <p :class="b('labels')">{{ $t('profile.name') }}:</p>
            <p :class="b('owner-info')">
              {{ currentOrder.customer?.firstName }}
              {{ currentOrder.customer?.middleName }}
              {{ currentOrder.customer?.lastName }}
            </p>
          </template>

          <template v-if="currentOrder.customer?.phone">
            <p :class="b('labels')">{{ $t('profile.mobile') }}</p>
            <p :class="b('owner-info')">{{ currentOrder.customer?.phone }}</p>
          </template>

          <template v-if="currentOrder.customer?.email">
            <p :class="b('labels')">E-mail</p>
            <p :class="b('owner-info')">{{ currentOrder.customer?.email }}</p>
          </template>
        </div>

        <div :class="b('info-user-container', '')">
          <template v-if="currentOrder.pickupDetails?.address">
            <p :class="b('labels-address')">
              {{ $t('myOrders.addressToGet') }}
              <span :class="b('owner-info')">
                {{ currentOrder.pickupDetails?.store?.name }}
                {{ currentOrder.pickupDetails?.address }}
              </span>
            </p>
          </template>
        </div>

        <div v-if="currentOrder.pickupDetails?.subwayName" :class="b('metro')">
          <span
            v-if="currentOrder.pickupDetails?.subwayColor"
            :class="b('metro-dot')"
            :style="`background-color: #${currentOrder.pickupDetails.subwayColor}`"
          >
            {{ isGzTheme ? '' : 'M' }}
          </span>
          {{ currentOrder.pickupDetails.subwayName }}
        </div>

        <div
          v-if="
            (currentOrder?.pickupDetails?.store?.howToGet ||
              currentOrder?.store.howToGet) &&
              currentOrder.receivingMethod === GetMethods.DELIVERY
          "
          :class="b('how-to-get')"
        >
          <p :class="b('description-title')">
            {{ $t('thanksForOrder.howToGet') }}
          </p>
          <p :class="b('description-text')">
            {{
              currentOrder.pickupDetails?.store?.howToGet ||
              currentOrder?.store.howToGet
            }}
          </p>
        </div>

        <div
          v-if="currentOrder.receivingMethod === GetMethods.DELIVERY"
          :class="b('methods-to-get-container')"
        >
          <h2 :class="b('methods-to-get-title')">
            {{ $t('myOrders.getMethod') }}
          </h2>

          <div :class="b('info-user-container')">
            <template v-if="currentOrder.deliveryDetails?.address">
              <p :class="b('labels')">{{ $t('myOrders.deliveryAddress') }}</p>
              <p :class="b('owner-info')">
                {{ currentOrder.deliveryDetails?.address }}
              </p>
            </template>

            <template v-if="currentOrder.deliveryDetails?.start">
              <p :class="b('labels')">{{ $t('myOrders.deliveryDate') }}</p>
              <p :class="b('owner-info')">
                {{ formatDeliveryDetailsDate() }}
              </p>
            </template>

            <template v-if="isGzTheme && currentOrder.paymentInfo?.method">
              <p :class="b('labels')">{{ $t('myOrders.paymentMethod') }}</p>
              <p :class="b('owner-info')">
                {{ paymentMethodText }}
              </p>
            </template>

            <template>
              <p :class="b('labels')">{{ $t('myOrders.paymentMethod') }}</p>
              <p :class="b('owner-info')">
                {{ $t('myOrders.payOnline') }}
                <span v-if="currentOrder.paymentInfo?.status">
                  - {{ currentOrder.paymentInfo?.status }}
                </span>
              </p>
            </template>

            <template v-if="currentOrder.deliveryDetails?.price">
              <p :class="b('labels')">{{ $t('myOrders.deliveryCost') }}</p>
              <p :class="b('owner-info')">
                {{ currentOrder.deliveryDetails?.price }} ₽
              </p>
            </template>

            <template v-if="isDefaultTheme && currentOrder.paymentInfo?.method">
              <p :class="b('labels')">{{ $t('pharmacy.paymentMethod') }}</p>
              <p :class="b('owner-info')">
                <span
                  >{{ $t('myOrders.payment') }}
                  <span :class="b('lower-case')">
                    {{
                      currentOrder.paymentInfo?.method
                        ? paymentMethods[
                          currentOrder.paymentInfo
                            ?.method as paymentMethodsCode
                          ]
                        : ''
                    }}.
                  </span>
                  {{ $t('myOrders.orderPayed') }}
                </span>
              </p>
            </template>
          </div>
        </div>

        <p
          v-if="currentOrder.receivingMethod === GetMethods.PICKUP"
          :class="b('show-map-text')"
          @click="isMapModalOpened = true"
        >
          {{ $t('map.showOnMap') }}
        </p>

        <template v-if="currentOrder.receivingMethod === GetMethods.PICKUP">
          <template v-if="isGzTheme">
            <p :class="b('available-text')">
              <span>{{ $t('pharmacy.availableAtPharmacy') }}:</span>
              <span>{{ shippingTime }}</span>
            </p>

            <div
              v-if="
                currentOrder?.pickupDetails?.store?.schedule ||
                  currentOrder.pickupDetails?.workTime
              "
              :class="b('schedule')"
            >
              <span v-if="isGzTheme" :class="b('info-title')">
                <UiIcon
                  :name="IconName.CLOCK"
                  width="20"
                  height="20"
                  :class="b('icon')"
                />
                {{ $t('pharmacy.timeWork') }}
              </span>
              {{
                currentOrder.pickupDetails?.workTime ||
                currentOrder?.pickupDetails?.store?.schedule?.name
              }}
            </div>
            <div
              v-if="
                currentOrder.store?.phone ||
                  currentOrder?.pickupDetails?.store?.phone
              "
              :class="b('schedule')"
            >
              <span v-if="isGzTheme" :class="b('info-title')">
                <UiIcon
                  :name="IconName.CALL"
                  width="20"
                  height="20"
                  :class="b('icon')"
                />
                {{ $t('pharmacy.phone') }}
              </span>
              {{
                currentOrder.store?.phone ||
                currentOrder?.pickupDetails?.store?.phone
              }}
            </div>

            <p :class="b('payment-method')">
              <span :class="b('info-title')">
                <UiIcon
                  v-if="isGzTheme"
                  :name="IconName.OK_CIRCLE"
                  width="20"
                  height="20"
                  is-filled
                  :class="b('icon')"
                />
                {{ $t('pharmacy.paymentMethod') }}
              </span>
              {{
                currentOrder.paymentInfo?.method
                  ? paymentMethods[
                    currentOrder.paymentInfo?.method as paymentMethodsCode
                    ]
                  : ''
              }}
            </p>
          </template>
        </template>

        <div
          v-if="currentOrder?.pickupDetails?.store?.schedule && isDefaultTheme"
          :class="b('info-container')"
        >
          <span>{{ currentOrder.pickupDetails.store.schedule.name }}</span>
        </div>

        <div
          v-if="
            currentOrder.receivingMethod === GetMethods.PICKUP && isDefaultTheme
          "
          :class="b('info-container')"
        >
          <div :class="b('labels')">
            <span>{{ $t('pharmacy.phone') }}:</span>
          </div>
          <div :class="b('additional-info')">
            {{ currentOrder?.pickupDetails?.store?.phone }}
          </div>
        </div>
        <div
          v-if="
            isDefaultTheme && currentOrder.receivingMethod === GetMethods.PICKUP
          "
          :class="b('info-container')"
        >
          <div :class="b('labels')">
            <span>{{ $t('pharmacy.paymentMethod') }}:</span>
          </div>
          <div :class="b('additional-info')">
            <span>
              {{
                currentOrder.paymentInfo?.method
                  ? paymentMethods[
                    currentOrder.paymentInfo?.method as paymentMethodsCode
                    ]
                  : ''
              }}
            </span>
          </div>
        </div>

        <div
          v-if="
            currentOrder.receivingMethod === GetMethods.PICKUP &&
              currentOrder.storagePeriod
          "
          :class="b('info-container')"
        >
          <div :class="b('labels')">
            <span>
              {{
                isDefaultTheme
                  ? $t('pharmacy.shelfLife')
                  : $t('myOrders.orderShelfLife')
              }}:
            </span>
          </div>
          <div :class="b('additional-info')">
            {{ formatDate(currentOrder.storagePeriod) }}
          </div>
        </div>
      </div>

      <p
        v-if="currentOrder?.receivingMethod === GetMethods.DELIVERY"
        :class="b('attention-text')"
      >
        * {{ $t('myOrders.attention') }}
      </p>
      <OrderProductsList
        v-if="currentOrder?.details && currentOrder?.details[0]?.items"
        :products-list="currentOrder?.details[0]?.items as IProduct[]"
        :sum="totalPrice"
        :formatted-date-with-hours="
          currentOrder.storagePeriod
            ? formatDateWithHours(currentOrder.storagePeriod)
            : '-'
        "
      />
      <OrderModalMap
        v-if="
          currentOrder &&
          isMapModalOpened &&
          currentOrder.pickupDetails?.latitude &&
          currentOrder.pickupDetails?.longitude
        "
        v-model:show="isMapModalOpened"
        :pharmacies="[
          {
            latitude: currentOrder.pickupDetails?.latitude || 0,
            longitude: currentOrder.pickupDetails?.longitude || 0,
          },
        ]"
      />
    </UserLayout>

    <ModalDialog
      v-if="currentCancelReason"
      ref="closeDialogRef"
      :show="isCancelModalVisible"
      :title="$t('pharmacy.chooseCancelReason')"
      :class="b('cancel-reason-modal')"
      :view="ModalDialogViews.ORDER_CANCEL"
      :offset="ModalDialogOffset.medium"
      :max-width="isGzTheme ? '400px' : '450px'"
      :is-fullscreen="{ mobile: true }"
      @close="toggleCloseCancelModal"
    >
      <template #content>
        <p :class="b('text')">{{ t('pharmacy.chooseCancelText') }}</p>
      </template>
      <template #footer>
        <FormButton
          v-if="hasAllowedActions(AllowedActions.CANCEL)"
          :style-type="ButtonStyle.BORDER"
          :size="ButtonSize.MEDIUM"
          :static-width="isDefaultTheme ? '136px' : null"
          @click="cancelOrder"
        >
          {{ $t('pharmacy.chooseCancelButtonYes') }}
        </FormButton>
        <FormButton
          v-if="hasAllowedActions(AllowedActions.CANCEL)"
          :size="ButtonSize.MEDIUM"
          :static-width="isDefaultTheme ? '136px' : null"
          @click="callCloseDialog"
        >
          {{ $t('pharmacy.chooseCancelButtonNo') }}
        </FormButton>
      </template>
    </ModalDialog>
  </client-only>
</template>

<script setup lang="ts">
import { useRuntimeConfig, navigateTo, useRequestURL } from 'nuxt/app';
import { ref, computed, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { UserLayout } from '@/features/user/layout';
import { OrderProductsList } from '@/pages/order-id/components/products-list';
import { OrderModalMap } from '@/pages/order-id/components/modal-map';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { useCartStore } from '@/entities/cart';
import { ButtonStyle, FormButton, ButtonSize } from '@/shared/ui/form/button';
import { orderApi } from '@/entities/orders';
import {
  AllowedActions,
  IProduct,
  OrderResponseData,
  OrderStatusCode,
  paymentMethods,
  paymentMethodsCode,
  PaymentOnline,
} from '@/entities/orders/model';
import { shortMonths } from '@/pages/my-orders/model';
import {
  ModalDialog,
  ModalDialogOffset,
  ModalDialogViews,
} from '@/shared/ui/modal/dialog';
import { IRadioOption } from '@/shared/ui/form/radio-buttons/model';
import { gtmEvent } from '@/features/analytics/gtm';
import { seoConfig } from '@/shared/config';
import { GetMethods } from '@/pages/order-id/model.ts';
import { PAYMENT_METHOD, PAYMENT_METHOD_TEXT } from '@/pages/order-id/model';
import { useCheckoutStore } from '@/entities/checkout/store';
import { shippingTimeHandler } from '@/entities/checkout/helpers/shipping-time-handler.ts';
import { OrderItemType } from '@/entities/checkout';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

const isLoading = ref(false);
const hasError = ref(false);
const isMapModalOpened = ref(false);
const isCancelModalVisible = ref(false);
const orderId = useRoute().params.id;
const currentOrder = ref<OrderResponseData>(null);
const cancelReasons = ref<IRadioOption[]>([]);
const currentCancelReason = ref<string>('');
const userReason = ref<string>('');
const cityStore = useCityStore();
const { t } = useI18n();
const closeDialogRef = ref<null | InstanceType<typeof ModalDialog>>(null);
const cartStore = useCartStore();
const checkoutStore = useCheckoutStore();
const pageUrl = useRequestURL();

onMounted(async () => {
  await getOrder();
  await getCancelReasons();
});

const callCloseDialog = () => {
  if (closeDialogRef.value) {
    closeDialogRef.value.closeDialog();
  }
};

const isVisiblePayOnline = computed(() => {
  return (
    currentOrder.value?.allowedActions.includes(AllowedActions.PAY_ONLINE) &&
    !isLoading.value &&
    !hasError.value
  );
});

async function getOrder() {
  currentOrder.value = await orderApi.getOrder(orderId as string);
}

const shippingTime = computed<string>(() => {
  const time = shippingTimeHandler(currentOrder.value?.shippingTime || '');

  return time.includes('мин') || time.includes('час') ? `через ${time}` : time;
});

const breadcrumbs = computed(() => {
  return [
    { name: cityStore.mainPageName, link: routerPath.index() },
    { name: t('menu.lk'), link: routerPath.myProfile() },
    { name: t('menu.myOrders'), link: routerPath.myOrders() },
    { name: `${t('myOrders.order')} №${currentOrder.value?.number || ''}` },
  ];
});

async function getCancelReasons() {
  const reasons = await orderApi.getCancelOrderReason();
  cancelReasons.value = reasons.map((reason) => ({
    value: reason.code,
    label: reason.name,
  }));
  const [firstCancelReason] = cancelReasons.value;
  currentCancelReason.value = firstCancelReason.value as string;
}

const toggleCloseCancelModal = () => {
  isCancelModalVisible.value = false;
};

function formatPaymentMethods(method: string) {
  switch (method) {
    case PAYMENT_METHOD.ONLINE:
      return PAYMENT_METHOD_TEXT.ONLINE;
    default:
      return method;
  }
}

const paymentMethodText = computed(() => {
  return formatPaymentMethods(currentOrder.value?.paymentInfo?.method || '');
});

const totalPrice = computed(() => {
  const details = currentOrder.value?.details || [];
  const detail = details.find((item) => item.actual);

  if (!detail) {
    return 0;
  }

  return detail.totals.totalPrice;
});

function formatDate(incomeDate: string) {
  const date = new Date(incomeDate);
  return `${date.getDate()} ${shortMonths[date.getMonth()]} ${date.getFullYear()} г.`;
}

function formatDateWithHours(incomeDate: string) {
  const date = new Date(incomeDate);

  return `${date.getDate()} ${shortMonths[date.getMonth()]} ${date.getFullYear()} г. ${date.getHours()}:${date.getMinutes()}`;
}

async function payOnline() {
  isLoading.value = true;
  let data = {} as PaymentOnline;

  if (currentOrder.value && currentOrder.value?.details) {
    data = {
      orderNumber: currentOrder.value.number || '',
      paymentSum: currentOrder.value?.details[0]?.total || 0,
      legalEntityId: currentOrder.value?.deliveryDetails?.store?.inn || '',
      isHold: currentOrder.value.status?.code !== OrderStatusCode.COMPLETED,
    };
  }

  const response = await orderApi.paymentOnline(data);

  if (response && response.confirmationUrl) {
    window.location.href = response.confirmationUrl;
  } else {
    hasError.value = true;
  }

  isLoading.value = false;
}
function formatDeliveryDetailsDate() {
  if (
    currentOrder.value &&
    currentOrder.value.deliveryDetails?.start &&
    currentOrder.value.deliveryDetails?.end
  ) {
    const startDate = new Date(currentOrder.value.deliveryDetails.start);
    const endDate = new Date(currentOrder.value.deliveryDetails?.end);

    // Форматируем дату
    const optionsDate: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
    };
    const formattedDate = startDate.toLocaleDateString('ru-RU', optionsDate);

    // Форматируем время
    const optionsTime: Intl.DateTimeFormatOptions = {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    };
    const startTime = startDate.toLocaleTimeString('ru-RU', optionsTime);
    const endTime = endDate.toLocaleTimeString('ru-RU', optionsTime);

    return `${formattedDate} с ${startTime} до ${endTime}`;
  }
  return '';
}

async function cancelOrder() {
  await orderApi.deleteOrderById(orderId, {
    code: currentCancelReason.value,
    userInput: userReason.value,
  });

  if (currentOrder.value) {
    gtmEvent.refund(currentOrder.value);
  }

  toggleCloseCancelModal();
  await getOrder();
}

function hasAllowedActions(action: AllowedActions) {
  return currentOrder.value?.allowedActions.includes(action);
}

async function onClickExtendShelfLife() {
  await orderApi.extendStoragePeriodById(orderId);

  await getOrder();
}

async function repeatOrder() {
  const item = currentOrder.value?.details?.[0]?.items?.[0];

  if (!item?.price || !item?.priceType || !item?.product?.productId) return;

  const { add } = cartStore.useButtons({
    id: item.product.productId,
    itemType: OrderItemType.PRODUCT,
  });

  await add();
  await checkoutStore.fetchInitialState();
  await navigateTo(routerPath.checkout());
}

function viewReceipt() {
  window.open(
    currentOrder.value?.ofdReceiptUrl,
    '_blank',
    'noopener,noreferrer',
  );
}

useSeoMeta(seoConfig.orderId(pageUrl));
const { b } = useStyle('my-order');
</script>

<style scoped lang="scss">
$block: 'my-order';

.#{$block} {
  position: relative;

  &__spinner {
    margin-left: 58px;
  }

  &__title {
    @include fontH4;
    line-height: normal;
    margin-bottom: 20px;

    @include tablet {
      @include fontMedH3;
      line-height: normal;
    }
  }

  &__status {
    @include fontCapture;
    line-height: 19px;
    display: flex;
    gap: 6px;
    align-items: center;
    margin-bottom: 15px;

    @include tablet {
      @include fontRegular;
      line-height: 24px;
    }
  }

  &__canceled-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: color(red-alert);
    color: color(white-light);
    margin-left: 4px;
    margin-right: 3px;
  }

  &__ready-to-get-icon {
    color: color(supernova);
  }

  &__info-container {
    display: flex;
    gap: 10px;
    margin-bottom: 15px;
    min-width: 312px;
  }

  &__labels-address {
    color: unset;
    font-weight: 700;
  }

  &__labels {
    @include fontCapture;
    line-height: 19px;
    color: color(grey-nobel);
    display: flex;
    flex-direction: column;

    @include tablet {
      @include fontRegular;
      line-height: 24px;
    }
  }

  &__owner-info {
    @include fontCapture;
    line-height: 19px;
    display: flex;
    flex-direction: column;
    margin-bottom: 10px;

    @include tablet {
      @include fontRegular;
      line-height: 24px;
      width: max-content;
    }
  }

  &__sub-title {
    @include fontBoldCapture;
    line-height: 19px;

    @include tablet {
      @include fontBoldRegular;
      line-height: 24px;
    }
  }

  &__pharmacy-info {
    @include fontCapture;
    line-height: 19px;
    margin-bottom: 10px;
    color: color(grey-dim);

    @include tablet {
      @include fontRegular;
      line-height: 24px;
    }
  }

  &__metro {
    @include fontCapture;
    line-height: 19px;
    display: flex;
    align-items: center;
    margin-bottom: 5px;
    gap: 4px;

    @include tablet {
      @include fontRegular15;
      line-height: 22px;
    }
  }

  &__show-map-text {
    @include fontRegular;
    text-decoration: underline;
    color: color(primary);
    width: fit-content;
    margin-bottom: 10px;

    @include hover {
      color: color(secondary);
    }
  }

  &__additional-info {
    @include fontRegular;
    display: flex;
    flex-direction: column;
    color: color(grey-nobel);
  }

  &__back-link {
    @include fontCapture;
    display: flex;
    align-items: center;
    gap: 8px;
    color: color(primary);
    text-decoration: none;
    margin-bottom: 5px;
    width: fit-content;

    @include hover {
      color: color(secondary);
    }
  }

  &__arrow-icon {
    transform: rotate(180deg);
    color: color(grey-nobel);
    margin-bottom: 2px;
  }

  &__controls {
    display: flex;
    gap: 15px;
    align-items: center;
    flex-direction: column;

    @include tablet {
      flex-direction: row;
    }
  }

  &__button,
  &__button-cancel {
    width: 100%;

    @include tablet {
      width: auto;
    }
  }

  &__makePay {
    margin-left: 8px;
  }

  &__text-no-wrap {
    white-space: normal;
    margin-bottom: 10px;

    @include small-tablet {
      white-space: nowrap;
      margin: 0;
    }
  }

  &__info-label {
    margin-bottom: 20px;

    @include small-tablet {
      margin: 0;
    }
  }

  &__cancel-reason-input {
    margin-top: 20px;
  }

  &__cancel-reason-button {
    margin-top: 20px;
  }

  &__info-user-container {
    display: flex;
    flex-direction: column;

    @include tablet {
      display: grid;
      grid-template-columns: 52% 48%;
      grid-template-rows: auto auto;
    }
  }

  &__attention-text {
    @include fontRegular;
    line-height: 24px;
    margin: 10px 0 15px 0;
  }

  &__lower-case {
    text-transform: lowercase;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__info-container {
      margin-bottom: 5px;
    }
    &__description-title {
      @include fontBoldRegular;
    }

    &__description-text {
      @include fontCapture();
    }

    &__info-user-container {
      @include tablet {
        width: max-content;
        gap: 0 15px;
      }
    }

    &__labels {
      @include tablet {
        white-space: nowrap;
      }
    }

    &__metro-dot {
      @include fontBoldSmall;
      color: white;
      width: 20px;
      height: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 50%;
      flex-shrink: 0;
    }

    &__controls {
      display: flex;
      gap: 15px;
      align-items: center;
      flex-direction: column;
      margin-bottom: 20px;

      @include desktop {
        flex-direction: row;
        position: absolute;
        right: 0;
        top: 20px;
        margin-bottom: 0;
      }
    }

    &__button,
    &__button-cancel {
      @include fontBoldRegular;
      padding: 9px 26px;
      width: 100%;

      @include desktop {
        width: auto;
      }
    }

    &__button-cancel {
      border-color: color(grey-whisper);
      color: color(grey-dim);
    }

    &__additional-info {
      @include fontCapture;
      line-height: 19px;

      @include tablet {
        @include fontRegular;
        line-height: 24px;
      }
    }

    &__methods-to-get-title {
      @include fontBoldH2;
      margin-bottom: 8px;
    }
  }
}

.#{$block}--theme--gz {
  padding: 20px 24px;

  .#{$block} {
    &__metro-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      flex-shrink: 0;
      margin-right: 4px;
    }

    &__phone,
    &__payment-method,
    &__schedule {
      @include fontCapture;
      line-height: 19px;
      color: color(grey-nobel);
      display: flex;
      gap: 4px;
      align-items: center;
      margin-bottom: 6px;

      @include tablet {
        @include fontRegular;
        line-height: 24px;
        gap: 20px;
      }
    }

    &__info-title {
      @include fontCapture;
      display: flex;
      gap: 4px;
      width: 146px;
    }

    &__description-title {
      font-weight: 700;
    }

    &__show-map-text {
      margin-bottom: 15px;
    }

    &__available-text {
      @include fontBoldCapture;
      line-height: 19px;
      color: color(grey-nobel);
      display: flex;
      gap: 18px;
      margin-bottom: 8px;

      @include tablet {
        @include fontBoldRegular;
        line-height: 24px;
      }
    }

    &__button,
    &__button-cancel {
      @include fontMedRegular;
      padding: 9px 26px;
    }

    &__button-cancel {
      color: color(mine-shaft);
      border-color: color(mine-shaft);
    }

    &__controls {
      margin-bottom: 15px;
    }

    &__sub-title {
      margin-bottom: 5px;
    }

    &__labels,
    &__owner-info {
      margin-bottom: 0;
    }

    &__methods-to-get-title {
      margin: 20px 0 15px 0;
    }

    &__attention-text {
      @include fontRegular;
      line-height: 24px;
      margin-top: 15px;
    }

    &__info-user-container {
      &--separated {
        margin-bottom: 20px;
      }
    }
  }
}
</style>
