<template>
  <div :class="b()">
    <div>
      <h2>Заполните данные</h2>

      <span :class="b('secondary-text')">* — обязательное поле</span>

      <span :class="b('primary-text')">Данные получателя</span>

      <div :class="b('inputs')">
        <UiInput
          v-model="inputValueFio"
          label="ФИО*"
          placeholder="Введите свое ФИО"
          :error="error"
          :subtext="'При получении может потребоваться паспорт'"
          :preset="!!inputValueFio"
          autocomplete="on"
          :input-type="'text'"
          :class="b('fio-input')"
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
          :class="b('email-input')"
        />

        <UiInput
          v-model="inputValuePhone"
          label="Номер телефона*"
          placeholder="Введите номер"
          :error="error"
          :subtext="'Заказ будет привязан к номеру телефона'"
          :preset="!!inputValuePhone"
          autocomplete="on"
          :input-type="'phone'"
          :class="b('phone-input')"
        />

        <FormCheckbox
          :label="'Сообщайте мне о скидках, распродажах и новых акциях по почте'"
          :value="checkedAdd"
          @update:value="(checked: boolean) => (checkedAdd = checked)"
        />
      </div>

      <div :class="b('legal-entity-data')">
        <span :class="b('primary-text', { noMarginBottom: true })">
          Данные юридического лица
        </span>

        <span :class="b('secondary-text', { big: true, block: true })">
          Укажите ИНН компании или индивидуального предпринимателя, который
          будет оплачивать заказ
        </span>

        <div :class="b('inn-head-block')">
          <div :class="b('inn-input')">
            <UiInput
              v-model="inputValueInn"
              label="ИНН*"
              placeholder="Введите ИНН организации/ИП"
              :error="error"
              :preset="!!inputValueInn"
              autocomplete="on"
              :input-type="'text'"
            />
          </div>

          <UiButton
            :name="'Получить данные'"
            :color="BtnColors.GhostLavender"
            :class="b('get-inn-data-btn')"
          />
        </div>

        <UiNotification
          :class="b('inn-not-fount-notify')"
          text="Не нашли ИНН в реестре. Пожалуйста, проверьте введенные данные или заполните их вручную"
        />

        <div :class="b('org-name-kpp-ogrn-inputs')">
          <UiInput
            v-model="inputOrgName"
            label="Название организации*"
            placeholder="Введите название"
            :error="error"
            :preset="!!inputOrgName"
            autocomplete="on"
            :class="b('org-name-input')"
            :input-type="'text'"
          />

          <div :class="b('kpp-ogrn-inputs')">
            <UiInput
              v-model="inputKpp"
              label="КПП*"
              placeholder="КПП"
              :error="error"
              :preset="!!inputKpp"
              autocomplete="on"
              :input-type="'text'"
              :width="'100px'"
              :mobile-width="'70px'"
            />

            <UiInput
              v-model="inputOgrn"
              label="ОГРН/ОГРНИП*"
              placeholder="ОГРН/ОГРНИП"
              :error="error"
              :preset="!!inputOgrn"
              autocomplete="on"
              :input-type="'text'"
              :width="'180px'"
              :mobile-width="'100%'"
            />
          </div>
        </div>

        <FormTextarea
          v-model="inputLawAddress"
          :label="'Юридический адрес*'"
          placeholder="Введите юридический адрес"
          :error-text="inputLawAddress"
          :class="b('address-input')"
          @focus="lawAddressError = ''"
        />

        <FormCheckbox
          :label="'Совпадает с фактическим'"
          :value="IsSameAsFactAddress"
          @update:value="(checked: boolean) => (IsSameAsFactAddress = checked)"
        />

        <FormTextarea
          v-model="inputFactAddress"
          :label="'Фактический адрес*'"
          placeholder="Введите фактический адрес"
          :error-text="inputFactAddress"
          :class="b('address-input')"
          @focus="factAddressError = ''"
        />

        <div :class="b('general-fio-input')">
          <UiInput
            v-model="inputGeneralFio"
            label="ФИО руководителя*"
            placeholder="Введите ФИО руководителя"
            :error="error"
            :preset="!!inputGeneralFio"
            autocomplete="on"
            :input-type="'text'"
          />
        </div>
      </div>

      <span :class="b('primary-text')">Мои сохраненные организации</span>

      <OrderRegisterLegalEntityOrnData>
        <template #changeOrg>
          <div :class="b('change-org-block')">
            <span @click="isModalOpened = true">
              Выбрать другую организацию
            </span>
            <SvgIcon :name="'arrowRight'" :class="b('change-org-block-icon')" />
          </div>
        </template>
      </OrderRegisterLegalEntityOrnData>
    </div>

    <OrderRegisterCartSummary>
      <template #btn>
        <UiButton
          :size="BtnSizes.Expends"
          name="Перейти к выбору способа оплаты"
        />
      </template>
    </OrderRegisterCartSummary>
  </div>

  <div :class="b('desktop')">
    <ModalDialog
      v-model:show="isModalOpened"
      max-width="500px"
      :no-center-content="true"
    >
      <template #content>
        <OrderRegisterOrgChoiceModal />
      </template>
    </ModalDialog>
  </div>

  <div v-if="isModalOpened" :class="b('mobile')">
    <div :class="b('mobile-modal-wrapper')">
      <OrderRegisterOrgChoiceModal
        @change-visibility="() => (isModalOpened = false)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { UiInput } from '~/shared/ui/ui-input/input';
import { FormCheckbox } from '~/shared/ui/ui-form/checkbox';
import { OrderRegisterCartSummary } from '~/pages/order-registration/cartSummary';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { UiNotification } from '~/shared/ui/ui-other/notification';
import { FormTextarea } from '~/shared/ui/ui-form/textarea';
import { OrderRegisterLegalEntityOrnData } from '~/pages/order-registration/legal-entity-org-data';
import { SvgIcon } from '~/shared/ui/svg';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { OrderRegisterOrgChoiceModal } from '~/pages/order-registration/org-choice-modal';

const { b } = useStyle('order-register-filling-legal-entity-data');

const isModalOpened = ref(false);

const inputValuePhone = ref('');
const inputValueFio = ref('');
const inputValueEmail = ref('');
const inputValueInn = ref();

// inn inputs
const inputOrgName = ref('');
const inputKpp = ref('');
const inputOgrn = ref('');
const inputLawAddress = ref('');
const lawAddressError = ref('');
const inputFactAddress = ref('');
const factAddressError = ref('');
const inputGeneralFio = ref('');

// const errors = {
//   phone: 'Введите номер телефона',
// };

const error = ref('');

const checkedAdd = ref<boolean>(true);
const IsSameAsFactAddress = ref<boolean>(false);
</script>

<style scoped lang="scss">
$block: 'order-register-filling-legal-entity-data';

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

    &--big {
      font-size: 16px;
      line-height: 140%; /* 22.4px */
      letter-spacing: 0.16px;
    }

    &--block {
      @include tablet {
        display: block;
        max-width: 600px;
      }
    }
  }

  &__primary-text {
    color: color('text-pr');
    font-style: normal;
    letter-spacing: 0.16px;
    font-size: 20px;
    font-weight: 600;
    line-height: 130%; /* 26px */
    display: block;
    margin-bottom: 16px;
    margin-top: 24px;

    &--noMarginBottom {
      margin-bottom: 0;
    }
  }

  &__inputs {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__fio-input {
    @include tablet {
      width: 400px;
    }
  }

  &__inn-input,
  &__general-fio-input,
  &__address-input {
    @include tablet {
      width: 400px;
    }
  }

  &__email-input {
    @include tablet {
      width: 323px;
    }
  }

  &__org-name-input {
    @include tablet {
      width: 251px;
    }
  }

  &__phone-input {
    @include tablet {
      width: 303px;
    }
  }

  &__legal-entity-data {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__inn-head-block {
    display: flex;
    gap: 8px;
    flex-direction: column;

    @include tablet {
      align-items: end;
      flex-direction: row;
      gap: 4px;
    }
  }

  &__get-inn-data-btn {
    @include tablet {
      width: 200px;
      height: 50px !important;
    }
  }

  &__inn-not-fount-notify {
    @include tablet {
      width: 600px;
    }
  }

  &__org-name-kpp-ogrn-inputs {
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include tablet {
      flex-direction: row;
    }
  }

  &__kpp-ogrn-inputs {
    display: flex;
    gap: 12px;
  }

  &__change-org-block {
    display: flex;
    align-items: center;
    gap: 4px;

    > span {
      font-size: 16px;
      font-style: normal;
      font-weight: 600;
      line-height: 140%; /* 22.4px */
      color: color('amethyst-purple');
    }
  }

  &__change-org-block-icon {
    color: color('amethyst-purple');
  }

  &__desktop {
    display: none;

    @include tablet {
      display: flex;
    }
  }

  &__mobile {
    display: flex;

    @include tablet {
      display: none;
    }
  }

  &__mobile-modal-wrapper {
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    z-index: 4000000;
    padding: 0 16px;
    background-color: color('white');
  }
}
</style>
