<template>
  <div :class="b()">
    <BackStep
      :class="b('back-step')"
      name="Вернуться к списку"
      @click="onBack"
    />
    <div :class="b('top')">
      <p :class="b('title')">{{ store.address }}</p>
      <SvgIcon
        :class="b('icon-save', { 'is-active': isIconSaveActive })"
        name="save"
        @click="toggleIconSave"
      />
    </div>

    <p :class="b('about')">О магазине</p>
    <div :class="b('rating-block')">
      <SvgIcon name="star20" width="16" height="16" />
      <p :class="b('rating-feedback')">
        4,5 • 5 <span :class="b('feedback')">отзывов</span>
      </p>
    </div>

    <p :class="b('address')">{{ store.address }}</p>

    <div :class="b('metro-block')">
      <SvgIcon name="metro" width="16" height="16" />
      <template v-if="store.metros?.length">
        <p :class="b('metro')">{{ store.metros[0].name }}</p>
      </template>
      <template v-else>
        <p :class="b('metro')">...</p>
      </template>
      <SvgIcon name="personWalk" width="16" height="16" />
      <p :class="b('min')">6 мин.</p>
    </div>

    <p :class="b('phone-number')">{{ store.phone || '...' }}</p>

    <p :class="b('schedule')">
      {{ store.schedule?.name || '...' }}
    </p>

    <div :class="b('payment-methods')">
      <div
        v-for="method in formatPaymentMethods(store.paymentMethod)"
        :key="method"
        :class="method === PAYMENT_METHODS_TEXT.CARD ? b('cash') : b('by-card')"
      >
        <SvgIcon
          :class="b('icon')"
          :name="method === PAYMENT_METHODS_TEXT.CARD ? 'creditCard' : 'cash'"
          width="16"
          height="16"
        />
        {{ method }}
      </div>
    </div>

    <p :class="b('how-to-get')">Как добраться</p>
    <p :class="b('description')">
      Есть 3 направлений с которых можно доехать на личном транспорте:
    </p>

    <p :class="b('direction')">
      <span :class="b('bold')">1-ое направление: </span>
      ...
    </p>

    <p :class="b('direction')">
      <span :class="b('bold')">2-ое направление: </span>
      ...
    </p>

    <p :class="b('direction')">
      <span :class="b('bold')">3-ое направление: </span>
      ...
    </p>

    <UiButton
      :class="b('button-add')"
      :size="BtnSizes.VerySlim"
      name="Сохранить магазин"
      @click="onSaveAddress"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { SvgIcon } from '~/shared/ui/svg';
import { BackStep } from '~/features/back-step';
import { useStyle } from '~/shared/lib/style';
import { useFavoriteStore } from '~/entities/favorite/store';
import { type ILocalStore } from '~/entities/stores/model';
import {
  PAYMENT_METHODS,
  PAYMENT_METHODS_TEXT,
} from '~/pages/profile/my-addresses/model';
import { type IDeliveryPoint } from '~/entities/favorite/model';

const props = defineProps<{
  store: ILocalStore;
  isAddModalOpened?: boolean;
}>();

function formatPaymentMethods(methods?: string): string[] {
  if (!methods) return [];

  const paymentMethods = methods.split(',');

  return paymentMethods
    .map((method) => {
      switch (method) {
        case PAYMENT_METHODS.CARD:
          return PAYMENT_METHODS_TEXT.CARD;
        case PAYMENT_METHODS.CASH:
          return PAYMENT_METHODS_TEXT.CASH;
        default:
          return null;
      }
    })
    .filter((method) => method !== null) as string[];
}

const favoriteStore = useFavoriteStore();
const isIconSaveActive = ref(false);

function toggleIconSave() {
  isIconSaveActive.value = !isIconSaveActive.value;
}

async function onSaveAddress() {
  const deliveryForm: IDeliveryPoint = {
    regionId: 'msk',
    address: props.store?.address,
    cordsAddress: props.store?.name,
    latitude: props.store?.latitude,
    longitude: props.store?.longitude,
    active: false,
    entrance: '',
    floor: '',
    apartment: '',
  };

  try {
    await favoriteStore.saveAddress(deliveryForm);
    emits('update:isAddModalOpened', false);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log(e);
  }
}

function onBack() {
  emits('back');
}

const emits = defineEmits(['back', 'update:isAddModalOpened']);

const { b } = useStyle('list-card-item');
</script>

<style scoped lang="scss">
$block: 'list-card-item';

.#{$block} {
  @include small-desktop {
    max-width: 453px;
    max-height: 545px;
    overflow-y: scroll;
  }

  &__back-step {
    margin-top: 28px;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__title {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 20px;
      font-weight: 600;
      line-height: 130%;
    }
  }

  &__icon-save {
    cursor: pointer;
    stroke: color(dark-grey);
    color: color(white);

    &--is-active {
      color: color(text-pr);
      stroke: color(text-pr);
    }
  }

  &__about {
    margin-top: 20px;
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;

    @include small-desktop {
      margin-top: 24px;
    }
  }

  &__rating-block {
    margin-top: 9px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__rating-feedback,
  &__feedback {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__feedback {
    text-decoration: underline;
  }

  &__address {
    margin-top: 10px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      margin-top: 13px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__metro-block {
    margin-top: 4px;
    display: flex;
    align-items: center;

    @include small-desktop {
      margin-top: 6px;
    }
  }

  &__metro {
    margin: 0 10px 0 4px;
  }

  &__metro,
  &__min {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__phone-number {
    margin-top: 10px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 140%;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
    }
  }

  &__schedule {
    margin-top: 4px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      margin-top: 6px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__payment-methods {
    margin-top: 12px;
    display: flex;
    align-items: center;
    gap: 4px;

    @include small-desktop {
      margin-top: 16px;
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

  &__how-to-get {
    margin-top: 24px;
    color: color(dark-violet);
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%;
  }

  &__description,
  &__direction {
    margin-top: 12px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
    }
  }

  &__bold {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__button-add {
    margin-top: 16px;
    width: 100%;
    height: 46px;

    @include small-desktop {
      height: 50px;
    }
  }
}
</style>
