<template>
  <div :class="b()">
    <div>
      <h2>Проверьте данные</h2>

      <span :class="b('secondary-text-big--grey')">
        Пожалуйста, проверьте, что данные заполнены верно
      </span>
      <div :class="b('data-step-name')">
        <span :class="b('primary-text--big')">Самовывоз из магазина</span>
        <span :class="b('primary-text--change')">Изменить</span>
      </div>

      <div :class="b('data-step-info-wrapper')">
        <div :class="b('data-step-info')">
          <span :class="b('primary-text')">Красное&Белое</span>
          <OrderRegisterShopAddressBlock :little="true" />
          <p :class="b('primary-text--with-margin')">+7 495 149-97-79</p>
          <p :class="b('secondary-text--grey')">Ежедневно, 09:00–22:00 мск</p>
        </div>
        <div :class="b('data-step-info')">
          <p :class="b('medium-text')">
            Заказ можно забрать
            <span :class="b('medium-text-bold')">с 27 сентября</span>
          </p>
          <p :class="b('medium-text')">
            Срок хранения
            <span :class="b('medium-text-bold')">
              до 1 октября включительно
            </span>
          </p>
        </div>
        <div :class="b('data-step-info')">
          <p :class="b('medium-text-bold')">
            Оплата наличными или картой при получении заказа
          </p>

          <img
            src="@/assets/images/paymentType/card.png"
            alt="card"
            width="97px"
            style="margin-right: 6px; margin-top: 12px"
          />

          <img
            src="@/assets/images/paymentType/cash.png"
            alt="card"
            width="131px"
          />
        </div>
      </div>

      <div :class="b('data-step-name')">
        <span :class="b('primary-text--big')">Данные покупателя</span>
        <span :class="b('primary-text--change')">Изменить</span>
      </div>

      <div :class="b('data-step-info-wrapper')">
        <div :class="b('data-step-info', { customer: true })">
          <div>
            <p :class="b('secondary-text--grey')">Фамилия, имя и отчество</p>
            <p :class="b('primary-text')">Иванов Константин Константинович</p>
            <p :class="b('secondary-text--low-grey')">
              При получении может потребоваться паспорт
            </p>
          </div>

          <div>
            <p :class="b('secondary-text--grey')">Email</p>
            <p :class="b('primary-text')">ivanov@google.com</p>
            <p :class="b('secondary-text--low-grey')">
              На почту вышлем чек и информацию о заказе
            </p>
          </div>

          <div>
            <p :class="b('secondary-text--grey')">Номер телефона</p>
            <p :class="b('primary-text')">+7 (800) 800-80-80</p>
            <p :class="b('secondary-text--low-grey')">
              Заказ будет привязан к номеру телефона
            </p>
          </div>

          <p :class="b('secondary-text--grey')">
            — Сообщайте мне о скидках, распродажах и новых акциях
          </p>
        </div>
      </div>

      <div v-if="props.isLegalEntity" :class="b('data-step-name')">
        <span :class="b('primary-text--big')">Данные юридического лица</span>
        <span :class="b('primary-text--change')">Изменить</span>
      </div>

      <OrderRegisterLegalEntityOrnData v-if="props.isLegalEntity" />

      <div v-if="props.isLegalEntity" :class="b('data-step-name')">
        <span :class="b('primary-text--big')">Доставка курьером</span>
        <span :class="b('primary-text--change')">Изменить</span>
      </div>

      <div v-if="props.isLegalEntity" :class="b('data-step-info-wrapper')">
        <div :class="b('data-step-info')">
          <span :class="b('primary-text')"
            >ул. Симонова, д. 256, лит. А, кв. 102, этаж 4, подъезд 2</span
          >
          <p :class="b('secondary-text--grey')">
            — позвоните перед приходом, пожалуйста
          </p>
        </div>
        <div :class="b('data-step-info')">
          <p :class="b('medium-text')">
            Заказ доставят
            <span :class="b('medium-text-bold')"
              >27 сентября, 11:00 - 12:00</span
            >
          </p>
          <p :class="b('medium-text')">
            Срок хранения
            <span :class="b('medium-text-bold')">
              до 1 октября включительно
            </span>
          </p>
        </div>
        <div :class="b('data-step-info')">
          <p :class="b('medium-text-bold')">
            Оплата наличными при получении заказа
          </p>

          <img
            src="@/assets/images/paymentType/cash.png"
            alt="card"
            width="131px"
            style="margin-top: 12px"
          />
        </div>
        <div :class="b('data-step-info')">
          <p :class="b('medium-text-bold', { withMargin: true })">
            Оплата на расчетный счет
          </p>

          <p :class="b('secondary-text--grey')">
            Счет отправим на указанную почту
          </p>
          <p :class="b('medium-text-bold')">ivanov@google.com</p>
        </div>
      </div>
    </div>

    <OrderRegisterCartSummary>
      <template #btn>
        <div
          :class="
            props.isLegalEntity
              ? b('desktop', { legalEntity: true })
              : b('desktop')
          "
        >
          <UiButton :size="BtnSizes.Expends" name="Оформить заказ" />

          <div :class="b('agreement-text')">
            Нажимая кнопку, я даю
            <span :class="b('agreement-text--important')">
              согласие на обработку персональных данных
            </span>
          </div>
        </div>
      </template>
    </OrderRegisterCartSummary>

    <div v-if="props.isLegalEntity" :class="b('mobile')">
      <UiButton :size="BtnSizes.Expends" name="Оформить заказ" />

      <div :class="b('agreement-text')">
        Нажимая кнопку, я даю
        <span :class="b('agreement-text--important')">
          согласие на обработку персональных данных
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { OrderRegisterCartSummary } from '~/pages/order-registration/cartSummary';
import { BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { OrderRegisterShopAddressBlock } from '~/pages/order-registration/map-section/components/adress-block';
import { OrderRegisterLegalEntityOrnData } from '~/pages/order-registration/legal-entity-org-data';

const props = defineProps<{
  isLegalEntity?: Boolean;
}>();

const { b } = useStyle('order-register-data-checking');
</script>

<style scoped lang="scss">
$block: 'order-register-data-checking';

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
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;

    &--grey {
      color: color('dark-grey');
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

  &__data-step-name {
    margin-top: 28px;
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;

    @include tablet {
      width: 670px;
    }
  }

  &__data-step-info-wrapper {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__data-step-info {
    padding: 16px 24px;
    background-color: color('light-grey');
    border-radius: 16px;

    &--customer,
    &--legalEntity {
      display: flex;
      flex-direction: column;
      gap: 14px;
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

  &__medium-text,
  &__medium-text-bold {
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;

    &--withMargin {
      margin-bottom: 10px;
    }
  }

  &__medium-text {
    color: color('dark-grey');
  }

  &__medium-text-bold {
    color: color('text-pr');
  }

  &__inn-kpp-ogrn {
    display: flex;
    margin-bottom: 6px;
    margin-top: 12px;
    gap: 4px;
  }

  &__desktop {
    display: flex;
    gap: 12px;
    flex-direction: column;

    &--legalEntity {
      display: none;

      @include tablet {
        display: flex;
      }
    }
  }

  &__mobile {
    display: flex;
    flex-direction: column;
    gap: 8px;
    position: fixed;
    bottom: 54px;
    left: 0;
    background-color: color('white');
    padding: 12px 16px;

    @include tablet {
      display: none;
    }
  }
}
</style>
