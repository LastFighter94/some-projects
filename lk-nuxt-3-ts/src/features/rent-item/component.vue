<template>
  <div :class="b()">
    <RentItemMainInfo
      :subscription="subscription"
      :is-rent="!!subscription.tarif.requiredPeriod"
      @click="emit('clickAction')"
    />

    <div :class="b('period-info')" @click="emit('clickAction')">
      <div :class="b('period-info--left')">
        <div v-if="noDates === false">
          <span :class="b('description')">Начало аренды</span>
          <span :class="b('description', { 'bold-version': true })">
            {{ getDateOptionOne(subscription.registrationDate) }}
          </span>
        </div>
        <div v-if="subscription.nextPaymentDate">
          <span :class="b('description')">След. оплата</span>
          <span :class="b('description', { 'bold-version': true })">
            {{ getDateOptionOne(subscription.nextPaymentDate) }}
          </span>
        </div>
      </div>

      <div v-if="hasSubscriptionActsToSign" :class="b('svg-act-wrapper')">
        <SvgIcon :name="'svgAct'" />
      </div>
    </div>

    <div v-if="noDates === false" :class="b('period-info')">
      <div :class="b('period-info--content')">
        <span :class="b('description')">Оформление</span>
        <span :class="b('description', { 'bold-version': true })">{{
          getDateOptionOne(subscription.registrationDate)
        }}</span>
      </div>
    </div>

    <NoteSubInfo
      v-if="hasSubscriptionActsToSign"
      variant="action"
      text="Подпишите новый акт"
      button-text="Подписать"
      @click="emit('clickAction')"
    />

    <!-- ждем доработки с сервера -->
    <!--    <NoteSubInfo-->
    <!--      variant="alert"-->
    <!--      text="Задолженность: 12 900 ₽"-->
    <!--      button-text="Оплатить"-->
    <!--    />-->

    <template v-if="[2, 3, 6].includes(subscription.status)">
      <NoteSubInfo
        v-if="subscription?.firstPayment.delivery"
        variant="deliveryInfo"
        text="С вами свяжутся для уточнения доставки"
        :sub-text="
          subscription.deliveryDate
            ? `Дата доставки ${getDateOptionOne(subscription.deliveryDate)}`
            : 'Дата доставки ...'
        "
        @click="emit('clickAction')"
      />

      <NoteSubInfo
        v-else
        variant="deliveryPoint"
        :metro-name="office?.name ?? ''"
        :address="office?.address ?? ''"
        :schedule="office?.workingHours.replace('22', '20') ?? '-'"
        @click="emit('clickAction')"
      />
    </template>

    <NoteSubInfo
      v-if="subscription.needPayment && subscription.status !== 1"
      variant="action"
      text="Оплатите подписку"
      button-text="Оплатить"
      icon="svgCard"
      @click="payBtnAction"
    />

    <NoteSubInfo
      v-if="subscription.status === 5"
      variant="alert"
      :text="`Необходимо вернуть девайс до ${getDateOptionOne(subscription.registrationDate)}`"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { RentItemMainInfo } from '~/features/rent-item/components/main-info';
import { NoteSubInfo } from '~/features/note-sub-info';
import type { Subscription } from '~/entities/subscription/model';
import {
  createPayment,
  getDateOptionOne,
} from '~/shared/lib/glob-functions.ts';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import { useGetAddressInfo } from '~/shared/composition/useGetAddressInfo.ts';

const emit = defineEmits<{
  (e: 'clickAction'): void;
}>();

const { b } = useStyle('rent-item');

const globalStore = useGlobalStore();

const { subscription } = defineProps<{
  subscription: Subscription;
  noDates?: boolean;
}>();

const { addressInfo: office } = useGetAddressInfo(subscription.office);

const hasSubscriptionActsToSign = computed(() => {
  return (
    subscription.acts?.acts?.length &&
    subscription.acts?.acts.some(
      (a) => !a.clientSignature || !a.clientSignedDate,
    )
  );
});

const payBtnAction = async () => {
  if (globalStore.getClient?.city) {
    await createPayment(subscription.id, globalStore.getClient.city);
  }
};
</script>

<style scoped lang="scss">
$block: 'rent-item';

.#{$block} {
  padding: 16px;
  background-color: color('white');
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-radius: 24px;
  font-size: 14px;

  @include tablet {
    padding: 24px;
    gap: 12px;
  }

  &__period-info {
    display: flex;
    align-items: center;
    justify-content: space-between;

    &--left {
      display: flex;
      gap: 16px;

      > div {
        display: flex;
        flex-direction: column;
        border-left: 2px solid;
        padding-left: 4px;
      }

      > div:nth-child(1) {
        border-color: color('border-base-default');
      }

      > div:nth-child(2) {
        border-color: color('border-interactive-default');
      }
    }

    &--content {
      display: flex;
      border-left: 2px solid;
      padding-left: 4px;
      gap: 4px;
      border-color: color('border-interactive-default');
    }
  }

  &__svg-act-wrapper {
    display: flex;
    width: 44px;
    height: 44px;
    padding: 8px;
    justify-content: center;
    align-items: center;
    border: 2px solid color('border-base-default');
    border-radius: 12px;
  }

  &__sub-info {
    display: flex;
    justify-content: space-between;
    border-radius: 16px;
    padding: 8px;

    @include tablet {
      padding: 12px;
    }

    &--act {
    }
    &--delivery {
    }
    &--need-payment {
    }
    &--debt-or-turn-back {
    }

    &--act,
    &--debt-or-turn-back,
    &--need-payment {
      > button {
        width: fit-content;
        font-size: 12px;
        height: 36px;
      }
    }

    &--act,
    &--delivery,
    &--need-payment {
      background-color: color('bg-neutral-subtle');
    }

    &--debt-or-turn-back {
      background-color: color('bg-accent-error-subtle-disabled');
    }

    &--svg-and-text-div {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    &--column {
      flex-direction: column;
    }

    &--delivery {
      font-size: 12px;
      gap: 4px;
    }
  }

  &__metro-tag {
    background-color: color('white');
    padding: 0 8px;
    border-radius: 10px;
    width: fit-content;
    display: flex;
    gap: 4px;
    align-items: center;
  }

  //
  // text styles
  //

  &__description {
    color: color('base-secondary');
    word-break: break-word;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;

    &--bold-version {
      font-weight: 600;
      color: color('base-color');
    }
  }

  &__red-text {
    color: color('border-accent-error-default');
    font-weight: 500;
  }

  &__bold-text {
    font-weight: 600;
  }

  &__secondary-text {
    color: color('base-secondary');
  }

  &__metro-icon {
    &--green {
      color: color('bg-green-metro');
    }
  }
}
</style>
