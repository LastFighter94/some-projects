<template>
  <div :class="b(true)">
    <UiTextNotice
      v-if="checkoutStore.hasErrorMakeOrder || Boolean(localError)"
      :text="localError || $t('checkout.orderError')"
      error
    />
    <p v-if="!authorized" :class="b('note')">
      {{ $t('checkout.loginForDeliver') }}
    </p>

    <p v-if="isAsmRole" :class="b('description')">
      {{ $t('checkout.orderKC') }}
    </p>
    <FormButton
      :block="true"
      :size="ButtonSize.LARGE"
      :attrs="{ disabled: !buttonActive }"
      @click="onSubmit"
    >
      Оформить заказ
    </FormButton>
    <div :class="b('description')">
      Нажимая на кнопку, вы соглашаетесь
      <NuxtLink
        :class="b('link')"
        :to="routerPath.termsAndConditions()"
        target="_blank"
      >
        c правилами сайта
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { navigateTo } from 'nuxt/app';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import { useUserStore } from '@/entities/user';
import { routerPath } from '@/router';
import { useCheckoutStore } from '@/entities/checkout/store';
import { UiTextNotice } from '@/shared/ui/text-notice';
import { useFavoriteStore } from '@/entities/favorite/store.ts';
import { DEFAULT_REGION_ID, useCityStore } from '@/entities/city';
import { IDeliveryPoint } from '@/entities/favorite/model';

const userStore = useUserStore();
const checkoutStore = useCheckoutStore();
const favoriteStore = useFavoriteStore();
const cityStore = useCityStore();

const localError = ref('');
const timer = ref<null | ReturnType<typeof setTimeout>>(null);

const authorized = computed(() => {
  return userStore.isAuthorized;
});

const isAsmRole = computed(() => {
  return userStore.isAsmRole;
});

const buttonActive = computed(() => {
  return authorized.value;
});

function onSubmit() {
  localError.value = '';

  // Если самовывоз
  if (
    checkoutStore.deliveryType === 'pickup' &&
    !checkoutStore.state.pickupPoint
  ) {
    localError.value = 'Выберите аптеку для самовывоза';
    clearLocalError();
    return;
  }

  // Если доставка
  const timeslot = checkoutStore.state.deliveryInfo?.timeslot;
  if (checkoutStore.deliveryType === 'delivery' && !timeslot) {
    localError.value = 'Укажите адрес и время доставки';
    clearLocalError();
    return;
  }
  if (
    checkoutStore.deliveryType === 'delivery' &&
    !favoriteStore.savedAddresses.some(
      (address: IDeliveryPoint) =>
        address.address === checkoutStore.deliveryForm.address,
    )
  ) {
    favoriteStore.saveAddress({
      address: checkoutStore.deliveryForm.address,
      entrance: checkoutStore.deliveryForm.entrance,
      floor: checkoutStore.deliveryForm.floor,
      apartment: checkoutStore.deliveryForm.home,
      cordsAddress: checkoutStore.deliveryCoordinates.address,
      latitude: checkoutStore.deliveryCoordinates.latitude,
      longitude: checkoutStore.deliveryCoordinates.longitude,
      regionId: cityStore.activeRegion?.regionId || DEFAULT_REGION_ID,
      active: true,
    });
  }

  checkoutStore.makeOrder().then(async (orders) => {
    if (orders && orders.length) {
      if (
        !favoriteStore.savedAddresses.some(
          (address: IDeliveryPoint) =>
            address.address === checkoutStore.deliveryForm.address,
        )
      ) {
        await favoriteStore.saveAddress({
          address: checkoutStore.deliveryForm.address,
          entrance: checkoutStore.deliveryForm.entrance,
          floor: checkoutStore.deliveryForm.floor,
          apartment: checkoutStore.deliveryForm.home,
          cordsAddress: checkoutStore.deliveryCoordinates.address,
          latitude: checkoutStore.deliveryCoordinates.latitude,
          longitude: checkoutStore.deliveryCoordinates.longitude,
          regionId: cityStore.activeRegion?.regionId || DEFAULT_REGION_ID,
          active: true,
        });
      }

      await navigateTo(
        routerPath.thanksForOrder(orders.map((order) => order.id)),
      );

      setTimeout(() => {
        checkoutStore.refreshStore();
      }, 500);
    }
  });
}

function clearLocalError() {
  clearTimeout(timer.value as unknown as number);

  timer.value = setTimeout(() => {
    localError.value = '';
  }, 5000);
}

const { b } = useStyle('empty-basket');
</script>

<style scoped lang="scss">
$block: 'empty-basket';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 12px;

  &__note {
    text-align: center;
    color: #ee2c2c;
    @include fontRegular;
  }

  &__description {
    text-align: center;
    @include fontCapture(20px);
  }

  &__link {
    text-decoration: none;
    color: color('primary');

    @include hover {
      color: color('secondary');
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__note {
      @include fontCapture(20px);
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
