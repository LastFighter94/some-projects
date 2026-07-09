<template>
  <div :class="b(true)">
    <p :class="b('title')">{{ $t('checkout.paymentType') }}</p>
    <div v-if="isDeliveryMethod" :class="b('payments')">
      <div
        :class="
          b('payment', {
            card: true,
            new: true,
            'is-active': !Boolean(activeCard),
          })
        "
        @click="onClickCard(undefined)"
      >
        <div :class="b('payment-card-title')">{{ $t('checkout.newCard') }}</div>

        <UiIcon
          :name="IconName.PLUS"
          width="32"
          height="32"
          :class="b('icon-success')"
        />
      </div>
      <div
        v-for="card in checkoutStore.paymentCards?.paymentsData"
        :key="card.id"
        :class="
          b('payment', {
            card: true,
            'is-active': card.invoiceId === activeCard,
          })
        "
        @click="onClickCard(card)"
      >
        <div :class="b('payment-card-title')">{{ card.cardTitle }}</div>

        <UiIcon
          :name="IconName.CROSS"
          width="24"
          height="24"
          :class="b('delete-card-icon')"
          @click="onClickDeleteCard(card.id)"
        />

        <UiIcon
          is-filled
          :name="getCardIcon(card.cardType)"
          width="32"
          height="32"
        />
      </div>
    </div>
    <div v-else :class="b('payment', { 'is-active': true })">
      <div :class="b('payment-left')">
        <UiIcon :name="getIcon" width="32" height="32" :class="b('icon-box')" />
        <div :class="b('description')">
          <p :class="b('payment-time')">{{ paymentTypes?.paymentTime }}</p>
          <p :class="b('payment-type')">{{ paymentTypes?.paymentType }}</p>
        </div>
      </div>
      <UiIcon
        :name="IconName.SUCCESS_ARROW"
        width="16"
        height="16"
        :class="b('icon-success')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { useCheckoutStore } from '@/entities/checkout/store';
import { CardItem } from '@/entities/user/model';
import { userApi } from '@/entities/user';

const checkoutStore = useCheckoutStore();

const activeCard = ref('');

const paymentTypes = computed(() => {
  return checkoutStore.state.paymentsType;
});

const isDeliveryMethod = computed(
  () => checkoutStore.deliveryType === 'delivery',
);

const getIcon = computed(() => {
  return paymentTypes.value ? paymentTypes.value.icon : IconName.BOX;
});

function getCardIcon(type: 'MasterCard' | 'Mir' | 'Visa') {
  if (type === 'MasterCard') {
    return IconName.MASTER_CARD;
  }

  if (type === 'Mir') {
    return IconName.MIR;
  }

  return IconName.VISA;
}

function onClickCard(card: CardItem | undefined) {
  activeCard.value = card?.invoiceId ?? '';

  checkoutStore.invoiceId = card?.invoiceId ?? undefined;
}

async function onClickDeleteCard(cardId: string) {
  await userApi.deleteCardById(cardId);

  await checkoutStore.fetchPaymentCards();

  selectActiveCard();
}

function selectActiveCard() {
  const selectedCard = checkoutStore.paymentCards?.paymentsData.find(
    (item) => item.selected,
  );

  activeCard.value = selectedCard?.invoiceId ?? '';
  checkoutStore.invoiceId = selectedCard?.invoiceId ?? undefined;
}

onMounted(() => {
  selectActiveCard();
});

const { b } = useStyle('checkout-payment');
</script>

<style scoped lang="scss">
$block: 'checkout-payment';

.#{$block} {
  @include tablet {
    padding: 0;
    max-width: 384px;
  }

  &__icon-box {
    color: color(grey-dim);
  }

  &__title {
    font-size: 24px;
    font-style: normal;
    font-weight: 700;
    line-height: 32px;
  }

  &__payments {
    display: flex;
    gap: 16px;
  }

  &__payment {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border: 1px solid color(grey-silver);
    padding: 12px 16px;
    border-radius: 4px;
    margin-top: 20px;
    cursor: pointer;
    position: relative;

    &--is-active {
      border: 1px solid color(primary);

      .#{$block}__icon-success {
        color: color(primary);
      }

      .#{$block}__payment-card-title {
        color: color(primary);
      }

      .#{$block}__delete-card-icon {
        background-color: color(primary);
      }
    }
  }

  &__payment--card {
    padding: 8px 36px 8px 16px;
    cursor: pointer;
    gap: 8px;
  }

  &__payment--new {
    padding: 8px 16px;
  }

  &__payment-left {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__payment-type {
    @include fontCapture(20px);
    color: color(grey-dim);
  }

  &__payment-time {
    @include fontBoldRegular;
    color: color(primary);
  }

  &__icon-success {
    width: 100%;

    color: color(grey-nobel);
  }

  &__payment-card-title {
    @include fontBoldCapture;

    color: color(raiden-blue);
  }

  &__delete-card-icon {
    position: absolute;
    top: 0;
    right: 0;
    padding: 4px;
    border-radius: 0px 2px 0px 8px;
    background-color: color(grey-dark-silver);
    color: color(white-light);
  }
}

.#{$block}--theme--gz {
  .#{$block} {
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
