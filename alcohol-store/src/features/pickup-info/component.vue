<template>
  <div :class="b()">
    <h3 :class="b('title')">Самовывоз из магазина</h3>
    <p v-if="details.store?.name" :class="b('product-description')">
      {{ details.store?.name }}
    </p>
    <p v-if="details.store?.address" :class="b('address')">
      {{ details.store?.address }}
    </p>
    <p v-if="details.subwayName" :class="b('metro')">
      <SvgIcon
        v-if="details.subwayColor"
        name="metro"
        :class="b('icon-metro')"
        :style="{ color: `#${details.subwayColor}` }"
      />
      {{ details.subwayName }}
      <!--      <SvgIcon name="personWalk" :class="b('icon-walk')" />-->
      <!--      6 мин.-->
    </p>
    <p v-if="details.store?.phone" :class="b('phone')">
      {{ details.store?.phone }}
    </p>
    <p v-if="details.store?.schedule?.name" :class="b('schedule')">
      {{ details.store?.schedule?.name }}
    </p>

    <template v-if="!isCanceled">
      <p v-if="orderCompletionDate" :class="b('delivery-info')">
        Заказ доставлен
        <span :class="b('bold')">{{ orderCompletionDate }}</span>
      </p>
      <p v-else-if="formattedShippingTime" :class="b('delivery-info')">
        Заказ будет доставлен
        <span :class="b('bold')">{{ formattedShippingTime }}</span>
      </p>

      <p v-if="formattedStoragePeriod" :class="b('shelf-life')">
        Срок хранения
        <span :class="b('bold')">{{ formattedStoragePeriod }}</span>
      </p>

      <p :class="b('payment-method')">
        <SvgIcon name="creditCard" :class="b('icon')" />
        Оплата при получении заказа
      </p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';
import {
  type OrderPickupDetails,
  OrderStatusCode,
} from '~/entities/orders/model/server-model.ts';
import { getFormattedShippingTime } from '~/entities/checkout/helpers/shipping-time-handler.ts';

const props = defineProps<{
  details: OrderPickupDetails;
  shippingTime?: string | null;
  storagePeriod?: string | null;
  statusCode?: OrderStatusCode | null;
  modifiedAt?: string;
}>();

const formattedShippingTime = computed<string>(() => {
  const data = props.shippingTime
    ? getFormattedShippingTime(props.shippingTime)
    : null;

  if (!data) return '';

  const { formattedText } = data;

  if (formattedText.isDate) {
    return formattedText.shortDate;
  }

  return `через ${formattedText.time}`;
});

const orderCompletionDate = computed<string>(() => {
  if (props.statusCode !== OrderStatusCode.COMPLETED || !props.modifiedAt)
    return '';

  try {
    const date = new Date(props.modifiedAt);
    const today = new Date();

    if (date.setHours(0, 0, 0, 0) === today.setHours(0, 0, 0, 0)) {
      return 'сегодня';
    }

    return new Date(props.modifiedAt).toLocaleDateString('ru-RU');
  } catch {
    return '';
  }
});

const isCanceled = computed<boolean>(
  () => props.statusCode === OrderStatusCode.CANCELED,
);

const formattedStoragePeriod = computed<string>(() => {
  if (!props.storagePeriod) return '';

  try {
    return `до ${new Date(props.storagePeriod).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
    })} включительно`;
  } catch {
    return '';
  }
});

const { b } = useStyle('pickup-info');
</script>

<style scoped lang="scss">
$block: 'pickup-info';

.#{$block} {
  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include tablet {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__product-description {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 120%;
    margin-top: 16px;

    @include tablet {
      font-size: 18px;
      line-height: 140%;
    }
  }

  &__address {
    margin-top: 4px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      margin-top: 6px;
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__metro {
    display: flex;
    align-items: center;
    margin-top: 10px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      margin-top: 16px;
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__icon-metro {
    margin-right: 4px;
  }

  &__icon-walk {
    margin: 0 4px 0 10px;
  }

  &__phone {
    margin-top: 10px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      margin-top: 16px;
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__schedule {
    margin-top: 4px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      margin-top: 6px;
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__notification {
    margin-top: 20px;
  }

  &__delivery-info,
  &__shelf-life {
    margin-top: 20px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      margin-top: 28px;
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__shelf-life {
    margin-top: 4px;

    @include tablet {
      margin-top: 6px;
    }
  }

  &__bold {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__payment-method {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 11px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      margin-top: 12px;
      font-size: 16px;
      line-height: 140%;
    }
  }
}
</style>
