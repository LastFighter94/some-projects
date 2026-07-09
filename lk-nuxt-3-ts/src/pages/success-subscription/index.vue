<template>
  <div :class="b()">
    <img :class="b('img')" :src="successImg" alt="успешная подписка" />

    <div :class="b('sub-text-block')">
      <h2>Готово!</h2>
      <h2>Подписка оформлена</h2>
      <p :class="b('little-text')">Мы уже готовим ваш девайс!</p>
    </div>

    <div :class="b('subscription-info-wrapper')">
      <!--      <template v-if="route.query.paymentType">-->
      <!--        <h2 v-if="+route.query.paymentType === 2">Подписка успешно оплачена</h2>-->
      <!--        <h2 v-if="+route.query.paymentType === 1">Подписка успешно оформлена</h2>-->
      <!--      </template>-->

      <!--      <template v-else> No payment type - error </template>-->

      <div
        v-if="office || route.params.office === 'delivery'"
        :class="b('getting-info-wrapper')"
      >
        <p :class="b('little-text', { dark: true })" @click="goToMain">
          Получение:
        </p>

        <div v-if="route.params.office !== 'delivery'" :class="b('office')">
          <MetroInfo v-if="office" :office="office" />
        </div>

        <DeliveryDetailsInfo v-else-if="route.params.office === 'delivery'" />

        <template v-else>Error</template>
      </div>

      <p
        :class="b('little-text', { dark: true, center: true })"
        @click="goToMain"
      >
        На главную
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import successImg from '@/assets/images/success-subscription.png';
import { useStyle } from '~/shared/lib/style.ts';
import { useGetAddressInfo } from '~/shared/composition/useGetAddressInfo.ts';
import { routerName } from '~/router/model.ts';
import { DeliveryDetailsInfo } from '~/features/delivery-details-info';
import { MetroInfo } from '~/features/metro-info';

const { b } = useStyle('success-subscription-page');

const route = useRoute();

const { addressInfo: office } = useGetAddressInfo(String(route.params.office));

const router = useRouter();

const goToMain = async () => {
  await router.push({
    name: routerName.CATALOG,
  });
};
</script>

<style scoped lang="scss">
$block: 'success-subscription-page';

.#{$block} {
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;

  &__img {
    width: 240px;
    border-radius: 24px;

    @include tablet {
      width: 320px;
    }

    @include desktop {
      width: 380px;
    }
  }

  &__sub-text-block,
  &__img {
    margin-bottom: 24px;
  }

  &__sub-text-block {
    text-align: center;
  }

  &__little-text {
    color: color('base-secondary');
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;

    &--dark {
      color: color('bg-secondary-default');
      font-weight: 600;
    }

    &--center {
      text-align: center;
    }
  }

  &__subscription-info-wrapper {
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;

    @include tablet {
      max-width: 537px;
    }

    @include over-desktop {
      max-width: 776px;
    }
  }

  &__getting-info-wrapper {
    background-color: color('white');
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    border-radius: 24px;
  }

  &__office {
    background-color: color('white');
    border: 2px solid color('bg-base');
    display: flex;
    padding: 12px 16px;
    cursor: pointer;
    border-radius: 16px;
    align-items: start;
    flex-direction: column;
  }
}
</style>
