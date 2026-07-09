<template>
  <div :class="b()">
    <div>
      <h2>Выберите способ оплаты</h2>

      <span
        :class="
          b('secondary-text-big', { withMarginBottomBig: true, grey: true })
        "
      >
        Выберите удобный способ оплаты заказа
      </span>

      <div
        v-for="(n, index) in ['1', '2']"
        :key="index"
        :class="b('block', { active: n === value })"
      >
        <div>
          <FormRadio v-model:value="value" :model-value="n" />
          <!--      <FormRadio v-model:value="value" :label="`Radio ${n}`" :model-value="n" />-->
        </div>
        <div :class="b('info')">
          <template v-if="n === '1'">
            <p :class="b('secondary-text-big', { black: true })">
              Оплата наличными или картой
            </p>

            <p :class="b('secondary-text', { grey: true })">
              Оплата наличными или картой при получении заказа
            </p>
          </template>
          <template v-else>
            <p :class="b('secondary-text-big', { black: true })">
              На расчетный счет
            </p>

            <p :class="b('secondary-text', { grey: true })">
              Отправим вам счет на оплату
            </p>
          </template>
        </div>
      </div>

      <template v-if="value === '2'">
        <span
          :class="
            b('secondary-text-big', {
              withMarginTop: true,
              withMarginBottomMedium: true,
              black: true,
            })
          "
        >
          Напишите электронную почту для отправки расчетного счета
        </span>

        <UiInput
          v-model="searchInput"
          :input-type="'email'"
          label="Email"
          :width="'100%'"
          :placeholder="'Введите свой email'"
          :class="b('enter-email-input')"
        />
      </template>
    </div>

    <OrderRegisterCartSummary>
      <template #btn>
        <UiButton :size="BtnSizes.Expends" name="Далее" />

        <div :class="b('agreement-text')">
          Нажимая кнопку, я даю
          <span :class="b('agreement-text--important')">
            согласие на обработку персональных данных
          </span>
        </div>
      </template>
    </OrderRegisterCartSummary>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { OrderRegisterCartSummary } from '~/pages/order-registration/cartSummary';
import { BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { FormRadio } from '~/shared/ui/ui-form/radio';
import { UiInput } from '~/shared/ui/ui-input/input';

const { b } = useStyle('order-register-payment-type');

const value = ref<string>('');
const searchInput = ref('');
</script>

<style scoped lang="scss">
$block: 'order-register-payment-type';

.#{$block} {
  font-family: Manrope, serif;
  display: flex;
  flex-direction: column;

  @include tablet {
    justify-content: space-between;
    flex-direction: row;
  }

  > div {
    > h2 {
      color: color('text-pr');
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 28.8px */
      margin-bottom: 12px;
      font-size: 22px;

      @include tablet {
        font-size: 24px;
      }
    }
  }

  &__secondary-text {
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */

    &--grey {
      color: color('dark-grey');
    }

    &--low-grey {
      color: color('text-sc-two');
    }
  }

  &__secondary-text-big {
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;

    &--grey {
      color: color('dark-grey');
    }

    &--black {
      color: color('text-pr');
    }

    &--withMarginBottomBig {
      margin-bottom: 24px;
      display: block;
    }

    &--withMarginBottomMedium {
      margin-bottom: 14px;
      display: block;
    }

    &--withMarginTop {
      margin-top: 24px;
      display: block;
    }
  }

  &__primary-text {
    color: color('text-pr');
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;

    &--big {
      font-size: 18px;
      font-weight: 600;
    }

    &--with-margin {
      margin-top: 16px;
    }

    &--change {
      color: color('amethyst-purple');
      font-weight: 600;
    }
  }

  &__agreement-text {
    color: color('dark-secondary-grey');
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
    margin-top: -8px;

    &--important {
      font-weight: 600;
      color: color('amethyst-purple');
    }
  }

  &__block {
    display: flex;
    padding: 16px;
    align-items: flex-start;
    gap: 12px;
    flex-shrink: 0;
    border-radius: 16px;
    border: 1px solid color('low-grey');
    margin-bottom: 12px;

    @include tablet {
      width: 540px;
      margin-bottom: 12px;
    }

    &--active {
      border-color: color('amethyst-purple');
    }
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 10px;
    justify-content: space-around;
  }

  &__enter-email-input {
    @include tablet {
      width: 323px;
    }
  }
}
</style>
