<template>
  <div :class="b(true)">
    <div :class="b('content')">
      <div :class="b('head')">
        <p :class="b('title')" @click="openModal">
          {{ $t('checkout.bonusesAndPromos') }}
        </p>
        <UiIcon
          :name="IconName.ARROW_RIGHT_SMALL"
          width="24"
          height="24"
          :class="b('icon', { dropdown: openedModal })"
          @click="openModal"
        />
      </div>
      <div :class="b('accordion-body', { 'open-accordion': openedModal })">
        <div :class="b('actions')">
          <div v-if="authorized && bonuses" :class="b('points-body')">
            <p :class="b('point')">
              Списать <span>{{ bonuses }}</span>
            </p>
            <ToggleSwitcher
              :toggle="isBonusSwitchActive"
              @change-toggle="onChangeBonusSwitch"
            />
          </div>
          <div v-else-if="!authorized">
            <p :class="b('sign-in-text')">
              {{ $t('checkout.loginForBonuses') }}
            </p>
            <FormButton
              v-if="isDefaultTheme"
              :class="b('sign-in')"
              :style-type="ButtonStyle.BORDER"
              :block="true"
              @click="signIn"
            >
              Войти
            </FormButton>
            <FormButton
              v-else
              :class="b('sign-in')"
              :style-type="ButtonStyle.SECONDARY"
              :block="true"
              @click="signIn"
            >
              Войти
            </FormButton>
          </div>
        </div>

        <div v-if="savedPromoCode" :class="b('saved-promo-code')">
          <span>{{ savedPromoCode }}</span>
          <span :class="b('remove-promo-code')" @click="onRemovePromoCode">
            {{ $t('checkout.delete') }}
          </span>
        </div>
        <template v-else>
          <FormInput
            v-model:value="promoCode"
            :is-flat-bottom="true"
            :is-flat-right="true"
            :class="b('promo-code')"
            :label="$t('checkout.writePromo')"
            :default-font-size="true"
            label-color="#666666"
            :error-message="getResultError"
            @update:value="promoCodeChanged = true"
          />
          <FormButton
            :class="b('add-promo')"
            :style-type="
              promoCode.trim() ? ButtonStyle.FILLED : ButtonStyle.BORDER
            "
            :block="true"
            @click="onSendPromoCode"
          >
            {{ $t('checkout.addPromo') }}
          </FormButton>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { FormInput } from '@/shared/ui/form/input';
import { ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { ToggleSwitcher } from '@/pages/checkout/components/checkout-order-summary/bonuses/toggle-switcher';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { useUserStore } from '@/entities/user';
import { useCheckoutStore } from '@/entities/checkout/store';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { formatDecimal } from '@/shared/lib/formatter';
import { CheckoutCouponError, CheckoutCouponResult } from '@/entities/checkout';

const userStore = useUserStore();
const checkoutStore = useCheckoutStore();

const authorized = computed(() => userStore.isAuthorized);
const savedPromoCode = computed(() => checkoutStore.state.couponCode);
const isBonusSwitchActive = computed<boolean>(
  () => !!checkoutStore.state.bonuses?.spendBonuses,
);
const bonuses = computed<string>(() => {
  const score = checkoutStore.state.bonuses?.maxBonusDiscount || 0;

  return score
    ? `${formatDecimal(score)} ${declensionOfNum(parseInt(String(score), 10) || 0, ['бонус', 'бонуса', 'бонусов'])}`
    : '';
});

const getResultError = computed(() => {
  const res = checkoutStore.state.couponResult;

  if (!res) {
    return '';
  }

  let error = '';

  if (checkoutStore.state.flexPromoInfo?.couponError) {
    switch (checkoutStore.state.flexPromoInfo?.couponError) {
      case CheckoutCouponError.USER_ALREADY_REFERRER:
        error = 'Пользователь уже учувствует в программе «Приведи друга»';
        break;
      case CheckoutCouponError.INVALID_REF_CODE:
        error = 'Купон некорректный или завершилось время действия';
        break;
      case CheckoutCouponError.USER_NOT_VALID:
        error =
          'Пользователь не соответствует критериям программы «Приведи друга»';
        break;
      default:
        error = '';
        break;
    }
  }

  switch (checkoutStore.state.couponResult) {
    case CheckoutCouponResult.FAIL:
      error = 'Купон не применен, не соблюдены условия промоакции';
      break;
    case CheckoutCouponResult.UNKNOWN:
      error = 'Купон не зарегистрирован';
      break;
    case CheckoutCouponResult.EXPIRED:
      error = 'Купон принадлежит завершившейся промоакции';
      break;
    case CheckoutCouponResult.INVALID:
      error = 'Купон был использован и погашен ранее';
      break;
    default:
      error = '';
      break;
  }

  return promoCode.value && !promoCodeChanged.value ? error : '';
});

const promoCode = ref<string>('');
const promoCodeChanged = ref<boolean>(false);

function onSendPromoCode() {
  promoCodeChanged.value = false;
  checkoutStore.savePromoCoupon(promoCode.value ? promoCode.value : null);
}
function onRemovePromoCode() {
  promoCode.value = '';
  onSendPromoCode();
}
function onChangeBonusSwitch(activeToggle: boolean) {
  checkoutStore.spendBonuses(activeToggle);
}

function signIn() {
  checkoutStore.changeSignInModal(true);
}

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const openedModal = ref(false);

function openModal() {
  openedModal.value = !openedModal.value;
}

onMounted(() => {
  if (checkoutStore.state.bonuses?.spendBonuses) {
    openedModal.value = true;
  }

  if (checkoutStore.state.couponCode) {
    openedModal.value = true;
  }
});

const { b } = useStyle('checkout-bonuses');
</script>

<style scoped lang="scss">
$block: 'checkout-bonuses';

.#{$block} {
  padding: 0 16px;
  border-radius: 4px;
  order: 1;

  @include tablet {
    padding: 0;
  }

  @include small-desktop {
    padding: 20px;
    border: 1px solid color(grey-whisper);
    order: 2;
  }

  &__head {
    @include small-desktop {
      display: flex;
      justify-content: space-between;
    }
  }

  &__accordion-body {
    @include small-desktop {
      display: none;
    }

    &--open-accordion {
      display: block;
    }
  }

  &__title {
    font-size: 20px;
    font-weight: 700;
    @include hover;
    @include small-desktop {
      border: none;
    }
  }

  &__icon {
    display: none;
    @include small-desktop {
      display: block;
      transform: rotate(90deg);
      transition: 0.2s;
      @include hover;
    }

    &--dropdown {
      transform: rotate(270deg);
      transition: 0.2s;
    }
  }

  &__points-body {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid color(grey-whisper);
  }

  &__point {
    padding: 16px 0;
    @include fontBoldRegular;
    & span {
      color: color(primary);
    }
  }

  &__promo-code {
    margin-top: 20px;
  }

  &__add-promo {
    margin: 16px 0;
  }

  &__sign-in-text {
    margin: 20px 0;
    @include fontCapture();
  }

  &__saved-promo-code {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 20px;
  }

  &__remove-promo-code {
    color: color(lava);
    cursor: pointer;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include small-desktop {
        @include fontMedRegular;
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include small-desktop {
        @include fontBoldRegular;
      }
    }
  }
}
</style>
