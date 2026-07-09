<template>
  <div :class="b()">
    <div v-if="!isMoreThanOneOrder" :class="b('order')">
      <p v-if="firstOrder && firstOrder.number" :class="b('order-number')">
        Номер заказа: {{ firstOrder.number }}
      </p>
      <p v-if="getBonuses > 0" :class="b('order-bonus')">
        За этот заказ вы получите
        <span :class="b('bonuses')">{{ getBonuses }} {{ getBonusText }}</span>
      </p>
      <p :class="b('order-message')">{{ $t('thanksForOrder.orderMessage') }}</p>
      <div :class="b('customer')">
        <template v-if="customerInfo">
          <p :class="b('label')">Имя:</p>
          <span>{{ customerInfo }}</span>
        </template>

        <template v-if="customerPhone">
          <p :class="b('label')">Мобильный телефон:</p>
          <span>{{ customerPhone }}</span>
        </template>

        <template v-if="firstOrder?.customer?.email">
          <p :class="b('label')">E-mail:</p>
          <span>{{ firstOrder.customer.email }}</span>
        </template>
      </div>
    </div>

    <div v-else>
      <p :class="b('order-message', { bottom: true })">
        {{ $t('thanksForOrder.orderMessage') }}
      </p>

      <OrderAddress v-if="pharmacy" :pharmacy="pharmacy" />

      <br />

      <p :class="b('show-map')" @click="changeMapStatus">
        {{ $t('thanksForOrder.showInMap') }}
      </p>
    </div>
    <client-only>
      <ModalDialog
        v-if="pharmacy?.mapMarker"
        :show="mapStatus"
        max-width="100%"
        max-height="calc(100vh - 100px)"
        :content-max-height-none="true"
        @close="changeMapStatus"
      >
        <template #content>
          <UiMap
            ref="uiMapRef"
            map-height="calc(100vh - 50px)"
            :markers="[pharmacy.mapMarker]"
            :selected-item="pharmacy.mapMarker"
            :class="b('ui-map')"
          />
        </template>
      </ModalDialog>
    </client-only>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import { ThanksForOrderPharmacy } from '@/pages/thanks-for-order/components/model';
import { ModalDialog } from '@/shared/ui/modal/dialog';
import { useStyle } from '@/shared/lib/style';
import { UiMap } from '@/shared/ui/map';
import { ServerCheckoutOrder } from '@/entities/checkout';
import { formatPhoneNumber } from '@/shared/lib/formatter';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { BONUS_LOCALE } from '@/shared/config';
import { OrderAddress } from '@/pages/thanks-for-order/components/gz/order-address';

const mapStatus = ref(false);

const props = defineProps({
  isMoreThanOneOrder: {
    type: Boolean,
    default: false,
  },
  firstOrder: {
    type: Object as PropType<ServerCheckoutOrder | null>,
    default: () => null,
  },
  pharmacy: {
    type: Object as PropType<ThanksForOrderPharmacy | null>,
    default: () => null,
  },
});

const customerInfo = computed<string>(() => {
  const info: string[] = [];
  const customer = props.firstOrder?.customer;

  if (customer) {
    if (customer.firstName || customer.lastName || customer.middleName) {
      if (customer.lastName) info.push(customer.lastName);
      if (customer.firstName) info.push(customer.firstName);
      if (customer.middleName) info.push(customer.middleName);
    } else if (customer.email) {
      info.push(customer.email);
    }
  }

  return info.join(' ');
});

const getBonuses = computed(() => {
  return props.firstOrder?.details[0]?.bonusesAccrued ?? 0;
});

const getBonusText = computed(() => {
  return declensionOfNum(getBonuses.value, BONUS_LOCALE);
});

const customerPhone = computed<string>(() =>
  props.firstOrder?.customer?.phone
    ? formatPhoneNumber(props.firstOrder.customer.phone)
    : '',
);

function changeMapStatus() {
  mapStatus.value = !mapStatus.value;
}

const { b } = useStyle('order-description');
</script>

<style scoped lang="scss">
$block: 'order-description';

.#{$block} {
  &__order {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  &__order-number {
    @include fontMedRegular;

    @include small-desktop {
      @include fontMedH3Little;
    }
  }
  &__order-bonus {
    @include fontMedCapture;

    @include small-desktop {
      @include fontMedRegular;
    }
  }

  &__bonuses {
    color: color(denim);
  }

  &__customer {
    @include fontCapture();
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: max-content;

    @include tablet {
      display: grid;
      grid-template-columns: 40% 60%;
      grid-template-rows: auto auto;
    }

    @include small-desktop {
      @include fontRegular;
    }
  }

  &__label {
    color: color(grey-nobel);
  }

  &__order-message {
    @include fontCapture();

    @include small-desktop {
      @include fontRegular;
    }

    &--bottom {
      margin-bottom: 12px;
    }
  }

  &__logo-block {
    padding: 9px 5px;
    background: color(primary);
    border-radius: 6px;
  }

  &__logo {
    color: color(white-light);
  }

  &__get-bonus {
    display: flex;
    align-items: center;
    gap: 5px;
    text-wrap: normal;
    @include fontCapture();

    @include small-desktop {
      @include fontRegular;
    }
  }

  &__pharmacy-name {
    margin-bottom: 15px;
    @include fontBoldCapture;

    @include small-desktop {
      @include fontBoldRegular;
    }
  }

  &__show-map {
    margin-bottom: 15px;
    color: color(primary);
    text-decoration: underline;
    @include fontCapture();

    @include hover {
      color: color(primary-hover);
    }
  }

  &__pharmacy-details {
    display: flex;
    flex-direction: column;
    gap: 15px;
    margin-top: 15px;
  }

  &__pharmacy-description {
    display: flex;
    align-items: center;
    gap: 5px;
    @include fontCapture();
  }

  &__icon {
    color: color(grey-nobel);
  }

  &__ui-map {
    margin-top: 0 !important;
  }
}
</style>
