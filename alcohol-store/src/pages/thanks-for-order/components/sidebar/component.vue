<template>
  <div :class="b()">
    <div :class="b('block')">
      <div :class="b('price-block')">
        <div :class="b('row')">
          <p :class="b('total-price')">Общая стоимость</p>
          <p :class="b('final-price')">10 260 ₽</p>
        </div>
      </div>

      <div :class="b('summary-block')">
        <div :class="b('row')">
          <p :class="b('text')">Сумма заказа, 6 шт.</p>
          <p :class="b('value')">12 260 ₽</p>
        </div>
        <div :class="b('row')">
          <p :class="b('text')">
            Скидка на товары <SvgIcon name="arrowLeft" :class="b('icon')" />
          </p>
          <p :class="b('value')">– 1 000 ₽</p>
        </div>
        <div :class="b('row')">
          <p :class="b('text')">Промокод</p>
          <p :class="b('value')">– 1 000 ₽</p>
        </div>
        <div :class="b('row')">
          <p :class="b('text')">Самовывоз из магазина</p>
          <p :class="b('value')">Бесплатно</p>
        </div>
      </div>
    </div>

    <div :class="b('block')">
      <p :class="b('subscribe-title')">Подписаться на рассылку</p>
      <p :class="b('subscribe-text')">
        Получать уведомления о скидках, распродажах и новых акциях
      </p>
      <UiButton
        :class="b('button')"
        :size="BtnSizes.Expends"
        :color="BtnColors.GhostLavender"
        name="Подписаться"
        @click="onSubscribe"
      />
    </div>

    <div :class="b('block')">
      <p :class="b('questions-title')">У вас есть вопросы по заказу?</p>
      <p :class="b('questions-text')">
        Пожалуйста, свяжитесь с нами по номеру телефона
        <span :class="b('questions-bold')">+7 495 149-97-79</span>
      </p>
      <p :class="b('questions-text')">
        Передумали? Вы можете
        <Nuxtlink :class="b('link')" to="#">отменить заказ</Nuxtlink>
      </p>
    </div>
  </div>

  <ModalDialog v-model:show="isModalOpened" max-width="500px">
    <template #content>
      <div v-if="!isAccepted" :class="b('modal')">
        <h1 :class="b('modal-title')">Подписаться на рассылку</h1>
        <p :class="b('modal-text')">
          Оформите подписку, чтобы получать уведомления о скидках, распродажах и
          новых акциях
        </p>
        <UiInput
          :class="b('modal-input')"
          :model-value="inputModal"
          input-type="email"
          label="Email"
          placeholder="Введите Email"
        />
        <UiButton
          :class="b('modal-button')"
          :size="BtnSizes.VerySlim"
          name="Сохранить изменения"
          @click="isAccepted = true"
        />
        <p :class="b('modal-accept-text')">
          Нажимая кнопку, я даю
          <span :class="b('modal-accept-text-color')">
            согласие на обработку персональных данных
          </span>
        </p>
      </div>
      <ModalFinishedAlert
        v-else
        title="Вы подписались на рассылку"
        button-name="Продолжить покупки"
        :image-url="SubscribeDistributionImage"
        text="Мы будем держать вас в курсе актуальных скидок, распродаж и новых акций"
      />
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { UiInput } from '~/shared/ui/ui-input/input';
import { ModalFinishedAlert } from '~/features/modal-finished-alert';
import SubscribeDistributionImage from '~/assets/images/subscribe-distribution.png';
import { useStyle } from '~/shared/lib/style';

const isModalOpened = ref(false);
const isAccepted = ref(false);
const inputModal = ref('');

const emit = defineEmits(['subscribe']);

function onSubscribe() {
  emit('subscribe');
  isModalOpened.value = true;
}

const { b } = useStyle('thanks-for-order-sidebar');
</script>

<style scoped lang="scss">
$block: 'thanks-for-order-sidebar';

.#{$block} {
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  @include tablet {
    margin-top: unset;
    gap: 16px;
  }

  &__block {
    padding: 20px;
    border-radius: 16px;
    background-color: color(light-grey);
  }

  &__price-block {
    padding-bottom: 16px;
    border-bottom: 1px solid color(grey-line);

    @include tablet {
      padding-bottom: 20px;
    }
  }

  &__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__total-price,
  &__final-price {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 700;
    line-height: 120%;

    @include tablet {
      font-size: 24px;
    }
  }

  &__summary-block {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 16px;

    @include tablet {
      margin-top: 20px;
      gap: 12px;
    }
  }

  &__text {
    display: flex;
    align-items: center;
    gap: 4px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__value {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__icon {
    transform: rotate(-90deg);
  }

  &__subscribe-title,
  &__questions-title {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;

    @include tablet {
      font-size: 18px;
    }
  }

  &__subscribe-text,
  &__questions-text {
    margin-top: 10px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      margin-top: 12px;
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__button {
    margin-top: 12px;
    height: 40px !important;

    @include tablet {
      margin-top: 20px;
    }
  }

  &__link {
    text-decoration: none;
    color: color(amethyst-purple);
    cursor: pointer;
    font-weight: 600;
  }

  &__questions-bold {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      font-weight: 600;
      line-height: 140%;
    }
  }

  &__modal {
    &-title {
      color: color(dark-violet);
      font-size: 18px;
      font-weight: 600;
      line-height: 120%;

      @include tablet {
        font-size: 24px;
        font-weight: 700;
      }
    }

    &-text {
      margin-top: 8px;
      color: color(dark-grey);
      font-size: 14px;
      font-weight: 500;
      line-height: 140%;

      @include tablet {
        margin-top: 12px;
        font-size: 16px;
        line-height: 140%;
      }
    }

    &-input {
      margin-top: 16px;

      @include tablet {
        margin-top: 20px;
      }
    }

    &-button {
      margin-top: 20px;
      width: 100%;
      height: 46px;
      font-size: 14px !important;

      @include tablet {
        margin-top: 16px;
        font-size: 16px;
        height: 50px;
      }
    }

    &-accept-text,
    &-accept-text-color {
      color: color(dark-secondary-grey);
      font-size: 14px;
      font-weight: 500;
      line-height: 130%;
      transition: color 0.2s;
    }

    &-accept-text {
      margin-top: 12px;
    }

    &-accept-text-color {
      color: color(amethyst-purple);

      @include hover {
        color: color(bluebell);
      }
    }
  }
}
</style>
