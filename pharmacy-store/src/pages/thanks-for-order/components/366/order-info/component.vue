<template>
  <div :class="b()">
    <div :class="b('info')">
      <template v-if="pickupDetails">
        <div :class="b('description')">
          <p :class="b('address-title')">{{ $t('thanksForOrder.address') }}</p>
          <div :class="b('address-details')">
            <p
              v-if="order.store || pickupDetails.address"
              :class="b('address-pharmacy')"
            >
              <span v-if="order.store && order.store.name">{{
                order.store.name
              }}</span>
              <span v-if="pickupDetails.address"
                >, {{ pickupDetails.address }}
              </span>

              <span v-if="pickupDetails.store?.phone"
                >, {{ pickupDetails.store.phone }}
              </span>
            </p>

            <div v-if="order.pickupDetails?.subwayName" :class="b('metro')">
              <span
                v-if="order.pickupDetails?.subwayColor"
                :class="b('metro-dot')"
                :style="`background-color: #${order.pickupDetails.subwayColor}`"
              >
                M
              </span>
              {{ order.pickupDetails.subwayName }}
            </div>

            <p
              v-if="showPartnerNotification"
              :class="b('address-notification')"
            >
              [MOCK] {{ $t('thanksForOrder.partnerInfo') }}
            </p>
            <p :class="b('address-show-map')" @click="changeMapStatus">
              {{ $t('thanksForOrder.showInMap') }}
            </p>
          </div>
        </div>
        <div v-if="pickupDetails.store?.howToGet" :class="b('how-to-get')">
          <p :class="b('description-title')">
            {{ $t('thanksForOrder.howToGet') }}
          </p>
          <p :class="b('description-text')">
            {{ pickupDetails.store.howToGet }}
          </p>
        </div>
        <div v-if="pickupDetails.store.schedule" :class="b('working-time')">
          <p :class="b('description-title')">
            {{ $t('thanksForOrder.workTime') }}
          </p>
          <div :class="b('schedule-strokes')">
            <p
              v-for="schedule in formatCombinedSchedule(
                pickupDetails.store.schedule,
              )"
              :key="schedule"
            >
              {{ schedule }}
            </p>
          </div>
        </div>
      </template>
      <template v-if="deliveryDetails">
        <p :class="b('notification')">
          <span :class="b('notification-accent')">
            {{ $t('thanksForOrder.warning') }}
          </span>
          {{ $t('thanksForOrder.beforeDelivery') }}
        </p>

        <div v-if="deliveryAddress" :class="b('description')">
          <p :class="b('address-title')">
            {{ $t('thanksForOrder.deliveryAddress') }}
          </p>
          <div :class="b('address-details')">
            <p :class="b('address-pharmacy')">
              123
              {{ deliveryAddress }}
            </p>
          </div>
        </div>

        <div v-if="deliveryDateAndTime.date">
          <p :class="b('description-title')">
            {{ $t('thanksForOrder.deliveryDate') }}
          </p>
          <p :class="b('description-text')">{{ deliveryDateAndTime.date }}</p>
        </div>

        <div v-if="deliveryDateAndTime.time">
          <p :class="b('description-title')">
            {{ $t('thanksForOrder.deliveryTime') }}
          </p>
          <p :class="b('description-text')">{{ deliveryDateAndTime.time }}</p>
        </div>
      </template>

      <div :class="b('payments')">
        <p :class="b('description-title')">{{ $t('checkout.paymentType') }}</p>
        <p :class="b('description-text')">
          {{
            isPaymentOnReceipt
              ? $t('thanksForOrder.paymentOnReceipt')
              : $t('thanksForOrder.paymentOnline')
          }}
        </p>
      </div>
    </div>
    <div v-if="pickupDetails && mapPharmacy" :class="b('show-map')">
      <div :class="b('img')" :style="{ backgroundImage: `url(${MapImg})` }">
        <UiIcon
          :name="IconName.MARKER_366_V2"
          is-filled
          width="28"
          height="28"
        />
      </div>
      <p :class="b('show-map-text')" @click="changeMapStatus">
        {{ $t('thanksForOrder.showInMap') }}
      </p>
    </div>
    <client-only>
      <ModalDialog
        v-if="mapPharmacy"
        :show="mapStatus"
        max-width="50%"
        max-height="calc(100vh - 100px)"
        :content-max-height-none="true"
        title="Адрес самовывоза"
        :view="ModalDialogViews.SECONDARY"
        @close="changeMapStatus"
      >
        <template #content>
          <UiMap
            ref="uiMapRef"
            map-height="calc(100vh - 40px)"
            :markers="[mapPharmacy]"
            :selected-item="mapPharmacy"
            :class="b('ui-map')"
            remove-tablet-padding
          />
        </template>
      </ModalDialog>
    </client-only>
  </div>
</template>

<script setup lang="ts">
import { PropType, ref } from 'vue';
import { ModalDialog } from '@/shared/ui/modal/dialog';
import { UiMap } from '@/shared/ui/map';
import { IconName, UiIcon } from '@/shared/ui/icon';
import MapImg from '@/public/thanks-for-deliver/map-img.png';
import { MapMarker } from '@/shared/ui/map/model';
import { ModalDialogViews } from '@/shared/ui/modal/dialog/model.ts';
import { useStyle } from '@/shared/lib/style';
import {
  CheckoutReceivingMethod,
  ServerCheckoutOrder,
} from '@/entities/checkout';
import { formatCombinedSchedule } from '@/utils/formatCombinedSchedule';

const props = defineProps({
  order: {
    type: Object as PropType<ServerCheckoutOrder>,
    required: true,
  },
});

onMounted(() => {
  console.log(props.order);
});

const shortDateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
});
const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
  hour: '2-digit',
  minute: '2-digit',
});

const pickupDetails = computed(() =>
  props.order &&
  props.order.receivingMethod === CheckoutReceivingMethod.PICKUP &&
  props.order.pickupDetails
    ? props.order.pickupDetails
    : null,
);
const deliveryDetails = computed(() =>
  props.order &&
  props.order.receivingMethod === CheckoutReceivingMethod.DELIVERY &&
  props.order.deliveryDetails
    ? props.order.deliveryDetails
    : null,
);
const isPaymentOnReceipt = computed(
  () =>
    !!(
      props.order &&
      props.order.receivingMethod === CheckoutReceivingMethod.PICKUP
    ),
);
const mapPharmacy = computed<MapMarker | null>(() =>
  pickupDetails.value?.longitude &&
  pickupDetails.value?.latitude &&
  pickupDetails.value?.locationId
    ? {
        id: pickupDetails.value.locationId,
        latitude: pickupDetails.value.latitude,
        longitude: pickupDetails.value.longitude,
      }
    : null,
);
const deliveryAddress = computed(() => {
  const address: string[] = [];

  if (deliveryDetails.value) {
    if (deliveryDetails.value?.address)
      address.push(deliveryDetails.value.address);
    if (deliveryDetails.value?.entrance)
      address.push(`подьезд ${deliveryDetails.value.entrance}`);
    if (deliveryDetails.value?.floor)
      address.push(`этаж ${deliveryDetails.value.floor}`);
    if (deliveryDetails.value?.apartment)
      address.push(`квартира ${deliveryDetails.value.apartment}`);
  }

  return address.join(', ');
});
const deliveryDateAndTime = computed(() => {
  const result = {
    date: '',
    time: '',
  };
  const isExpressDelivery =
    deliveryDetails.value && deliveryDetails.value?.carrier === 'Yandex';

  if (isExpressDelivery && props.order?.createdAt) {
    const thirtyMinutes = 30 * 60 * 1000;
    const startDate = new Date(props.order.createdAt);
    const endDate = new Date(startDate.getTime() + thirtyMinutes);

    result.date = shortDateFormatter.format(startDate);
    result.time = `c ${timeFormatter.format(startDate)} до ${timeFormatter.format(endDate)}`;
  } else if (deliveryDetails.value?.start && deliveryDetails.value?.end) {
    const startDate = new Date(deliveryDetails.value.start);
    const endDate = new Date(deliveryDetails.value.end);

    result.date = shortDateFormatter.format(startDate);
    result.time = `c ${timeFormatter.format(startDate)} до ${timeFormatter.format(endDate)}`;
  }

  return result;
});

const mapStatus = ref(false);
const showPartnerNotification = ref(false);

function changeMapStatus() {
  mapStatus.value = !mapStatus.value;
}

const { b } = useStyle('order-info');
</script>

<style scoped lang="scss">
$block: 'order-info';

.#{$block} {
  margin-bottom: 32px;

  @include tablet {
    display: flex;
  }

  &__description {
    display: flex;
    flex-direction: column;
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 12px;
    flex-grow: 1;
  }

  &__address-title {
    @include fontBoldCapture;
  }

  &__address-details {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__address-pharmacy {
    @include fontCapture();
  }

  &__address-notification {
    @include fontCapture();
    color: color(grey-nobel);
  }

  &__address-show-map {
    color: color(primary);
    border-bottom: 1px solid color(primary);
    width: max-content;
    @include fontBoldCapture;

    @include tablet {
      display: none;
    }
  }

  &__description-title {
    @include fontBoldCapture;
  }

  &__description-text {
    @include fontCapture();
  }

  &__show-map {
    display: none;

    @include tablet {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
  }

  &__img {
    width: 80px;
    height: 80px;
    background-size: cover;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &__show-map-text {
    text-align: center;
    color: color(primary);
    text-decoration: underline;
    max-width: 60px;
    margin-top: 20px;
    @include fontSmall();

    @include hover {
      color: color(primary-hover);
    }
  }
  &__ui-map {
    margin-top: 0 !important;
  }

  &__notification {
    @include fontCapture();
  }
  &__notification-accent {
    font-weight: 700;
    color: color(secondary);
  }

  &__how-to-get {
    margin-top: 20px;
  }

  &__metro {
    @include fontCapture;
    line-height: 19px;
    display: flex;
    align-items: center;
    gap: 4px;

    @include tablet {
      @include fontRegular15;
      line-height: 22px;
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
}
</style>
