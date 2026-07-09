<template>
  <div :class="b()">
    <div>
      <h2>Заполните данные покупателя</h2>

      <span :class="b('secondary-text')">* — обязательное поле</span>

      <div :class="b('has-account-block')">
        <span :class="b('primary-text')">Уже есть аккаунт?</span>
        <span :class="b('primary-text', { enter: true })">Войти</span>
      </div>

      <div :class="b('inputs')">
        <div :class="b('inputs--auth-choice')">
          <UiInput
            v-model="inputValuePhone"
            label="Номер телефона*"
            placeholder="Введите номер"
            :error="error"
            :subtext="'Заказ будет привязан к номеру телефона'"
            :preset="!!inputValuePhone"
            autocomplete="on"
            :input-type="'phone'"
          />

          <div :class="b('social-wrapper')">
            <p :class="b('text')">Или c помощью</p>

            <div :class="b('socials')">
              <img
                v-for="img in socialImages"
                :key="img.id"
                :class="b('logos')"
                :src="img.imageUrl"
                alt="social logos"
              />
            </div>
          </div>
        </div>

        <UiInput
          v-model="inputValueFio"
          label="ФИО*"
          placeholder="Введите свое ФИО"
          :error="error"
          :subtext="'При получении может потребоваться паспорт'"
          :preset="!!inputValueFio"
          autocomplete="on"
          :input-type="'text'"
        />

        <UiInput
          v-model="inputValueEmail"
          label="Email"
          placeholder="Введите email"
          :error="error"
          :subtext="'На почту вышлем чек и информацию о заказе'"
          :preset="!!inputValueEmail"
          autocomplete="on"
          :input-type="'email'"
        />

        <FormCheckbox
          :label="'Сообщайте мне о скидках, распродажах и новых акциях по почте'"
          :value="checkedAdd"
          @update:value="(checked: boolean) => (checkedAdd = checked)"
        />
      </div>
    </div>

    <OrderRegisterCartSummary>
      <template #btn>
        <UiButton :size="BtnSizes.Expends" name="Далее" />
      </template>
    </OrderRegisterCartSummary>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import SocialImagesOk from '~/assets/images/product/socials/ok.png';
import SocialImagesVk from '~/assets/images/product/socials/vk.png';
import SocialImagesTBank from '~/assets/images/product/socials/t-bank.png';
import SocialImagesCheckmark from '~/assets/images/product/socials/checkmark.png';
import SocialImagesYandex from '~/assets/images/product/socials/yandex.png';
import { UiInput } from '~/shared/ui/ui-input/input';
import { FormCheckbox } from '~/shared/ui/ui-form/checkbox';
import { OrderRegisterCartSummary } from '~/pages/order-registration/cartSummary';
import { BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';

const { b } = useStyle('order-register-filling-client-data');

const socialImages = [
  { id: 0, imageUrl: SocialImagesOk },
  { id: 1, imageUrl: SocialImagesVk },
  { id: 2, imageUrl: SocialImagesTBank },
  { id: 3, imageUrl: SocialImagesCheckmark },
  { id: 4, imageUrl: SocialImagesYandex },
];

const inputValuePhone = ref('');
const inputValueFio = ref('');
const inputValueEmail = ref('');

// const errors = {
//   phone: 'Введите номер телефона',
// };

const error = ref('');

const checkedAdd = ref<boolean>(true);
</script>

<style scoped lang="scss">
$block: 'order-register-filling-client-data';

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
    color: color('dark-grey');
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
  }

  &__primary-text {
    color: color('dark-grey');
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;

    &--enter {
      font-style: normal;
      font-weight: 600;
      color: color('amethyst-purple');
    }
  }

  &__has-account-block {
    margin: 24px 0;
    display: flex;
    width: 280px;
    padding: 12px 20px;
    align-items: center;
    gap: 8px;
    border-radius: 16px;
    background-color: color('soft-violet');
  }

  &__social-wrapper {
    display: flex;
    flex-direction: column;
    align-items: start;
  }

  &__text {
    color: color(dark-grey);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;
  }

  &__inputs {
    display: flex;
    flex-direction: column;
    gap: 20px;

    &--auth-choice {
      display: flex;
      gap: 16px;
      flex-direction: column;

      @include tablet {
        flex-direction: row;
      }
    }
  }

  &__socials {
    display: flex;
    gap: 8px;
    margin-top: 4px;

    @include tablet {
      gap: 6px;
      margin-top: 6px;
    }
  }

  &__logos {
    width: 48px;
    height: 48px;
  }
}
</style>
