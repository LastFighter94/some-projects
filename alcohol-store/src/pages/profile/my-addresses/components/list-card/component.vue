<template>
  <div :class="b()">
    <div :class="b('top')">
      <p :class="b('title')">{{ name }}</p>

      <SvgIcon
        :class="b('icon-arrow')"
        name="bigArrowRight"
        width="20"
        height="20"
        @click="handleClick"
      />
    </div>

    <div :class="b('rating-block')">
      <SvgIcon name="star20" width="16" height="16" />
      <p :class="b('rating-feedback')">
        {{ 4.5 }} • {{ 4 }} отзывов
        <!--        add rate later  -->
      </p>
    </div>

    <p :class="b('address')">{{ address || 'ул. Симонова, д. 256, лит. А' }}</p>

    <div :class="b('metro-block')">
      <SvgIcon name="metro" width="16" height="16" />
      <template v-if="metros?.length">
        <p
          v-for="(metro, index) in metros"
          :key="metro.name || index"
          :class="b('metro')"
        >
          {{ metro.name }}
        </p>
      </template>
      <!--      remove code v-else when will be metros-->
      <template v-else>
        <p :class="b('metro')">Первомайская</p>
      </template>
      <SvgIcon name="personWalk" width="16" height="16" />
      <p :class="b('min')">{{ 4 }} мин.</p>
    </div>

    <p :class="b('phone-number')">{{ phone || '+7 (495) 149-97-79' }}</p>
    <p :class="b('schedule')">{{ schedule?.name || 'Ежедневно 9:00–18:00' }}</p>
    <div :class="b('payment-methods')">
      <div :class="b('cash')">
        <SvgIcon :class="b('icon')" name="creditCard" width="16" height="16" />
        Картой
      </div>
      <div :class="b('by-card')">
        <SvgIcon
          :class="b('icon')"
          name="cash"
          width="16"
          height="16"
        />Наличными
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';
import { type ISchedule, type IStoreMetro } from '~/entities/stores/model';
// import {
//   PAYMENT_METHODS,
//   PAYMENT_METHODS_TEXT,
// } from '~/pages/profile/my-addresses/model';

const props = defineProps<{
  address?: string;
  name: string;
  phone?: string;
  metros?: IStoreMetro[];
  schedule?: ISchedule;
  paymentMethod?: string;
  latitude?: number;
  longitude?: number;
  id?: string;
  storeId?: string;
}>();

const emits = defineEmits(['onClickCard']);

// function formatPaymentMethods(methods?: string): string {
//   if (!methods) return '';
//
//   const paymentMethods = methods.split(',');
//
//   const formattedMethods = paymentMethods
//     .map((method) => {
//       switch (method) {
//         case PAYMENT_METHODS.CARD:
//           return PAYMENT_METHODS_TEXT.CARD;
//         case PAYMENT_METHODS.CASH:
//           return PAYMENT_METHODS_TEXT.CASH;
//         default:
//           return null;
//       }
//     })
//     .filter((method) => method !== null) as string[];
//
//   return formattedMethods.join(', ');
// }

function handleClick() {
  emits('onClickCard', {
    name: props.name,
    address: props.address,
    phone: props.phone,
    metros: props.metros,
    schedule: props.schedule,
    paymentMethod: props.paymentMethod,
    latitude: props.latitude,
    longitude: props.longitude,
    id: props.id,
    storeId: props.storeId,
  });
}

const { b } = useStyle('my-addresses-list');
</script>
<style scoped lang="scss">
$block: 'my-addresses-list';

.#{$block} {
  padding: 20px 16px;
  border-radius: 16px;
  background: color(light-grey);

  @include small-desktop {
    padding: 20px 24px;
  }

  &__top,
  &__rating-block,
  &__metro-block,
  &__delivery-block {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__title {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;

    @include small-desktop {
      font-size: 18px;
    }
  }

  &__icon,
  &__icon-arrow {
    color: color(amethyst-purple);
  }

  &__icon-arrow {
    cursor: pointer;
  }

  &__rating-block {
    margin-top: 8px;
    justify-content: unset;
    gap: 8px;
  }

  &__rating-feedback {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__address {
    margin-top: 8px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__metro-block {
    margin-top: 4px;
    justify-content: unset;
  }

  &__metro {
    margin: 0 10px 0 4px;
  }

  &__min {
    margin-left: 4px;
  }

  &__metro,
  &__min {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__phone-number,
  &__schedule,
  &__delivery {
    margin-top: 8px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__schedule {
    margin-top: 4px;
  }

  &__delivery-block {
    margin-top: 8px;
    justify-content: unset;
    gap: 4px;
  }

  &__delivery {
    margin-top: 0;
  }

  &__payment-methods {
    margin-top: 8px;
    display: flex;
    align-items: center;
    gap: 4px;

    @include small-desktop {
      margin-top: 12px;
    }
  }

  &__cash,
  &__by-card {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    border-radius: 8px;
    border: 1px solid color(amethyst-purple);
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }
}
</style>
