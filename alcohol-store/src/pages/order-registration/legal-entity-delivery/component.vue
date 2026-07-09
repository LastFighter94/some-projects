<template>
  <div :class="b()">
    <div :class="b('tabs-block')">
      <div>
        <UiTabs
          v-model:active-tab-index="selectedTab"
          usual-text
          :tabs="TABS"
          :border-radius="'12px'"
          :no-tab-min-scale="true"
          :sub-string-text="true"
          :class="b('tabs', { map: selectedTab === 1 })"
        />

        <div v-if="selectedTab === 0" :class="b('courier-data')">
          <div>
            <h2 :class="b('head-text')">Укажите адрес покупателя</h2>

            <span :class="b('secondary-text')">* — обязательное поле</span>
          </div>

          <p :class="b('city')">
            Ваш город Москва

            <SvgIcon :name="'arrowRight'" />
          </p>

          <h4>Ваши сохраненные адреса</h4>

          <UiAddressCard />

          <UiInput
            v-model="inputValueStreet"
            label="Улица, N дома, корпус*"
            placeholder="Введите улицу и дом"
            :error="error"
            :preset="!!inputValueStreet"
            autocomplete="on"
            :input-type="'text'"
          />

          <div :class="b('flat-floor-entrance')">
            <UiInput
              v-model="inputValueFlat"
              label="Квартира"
              placeholder="№"
              :error="error"
              :preset="!!inputValueFlat"
              autocomplete="on"
              :input-type="'text'"
              :width="'100%'"
            />

            <UiInput
              v-model="inputValueFloor"
              label="Этаж"
              placeholder="№"
              :error="error"
              :preset="!!inputValueFloor"
              autocomplete="on"
              :input-type="'text'"
              :width="'100%'"
            />

            <UiInput
              v-model="inputValueEntrance"
              label="Подъезд"
              placeholder="№"
              :error="error"
              :preset="!!inputValueEntrance"
              autocomplete="on"
              :input-type="'text'"
              :width="'100%'"
            />
          </div>

          <FormTextarea
            v-model="comment"
            :label="'Комментарий'"
            placeholder="Оставьте комментарий курьеру, например, позвонить перед доставкой или не звонить в дверь"
            :error-text="commentError"
            @focus="commentError = ''"
          />
        </div>

        <div v-if="selectedTab === 0" :class="b('courier-data')">
          <div>
            <h2 :class="b('head-text')">Желаемое время доставки</h2>

            <span :class="b('secondary-text')"
              >Выберите удобную дату и время доставки</span
            >
          </div>

          <div :class="b('delivery-time')">
            <UiSelectTwo
              v-model="selectedValue"
              :options="selectOptions"
              :label="'Дата доставки'"
              :class="b('width-max')"
            />
            <UiSelectTwo
              v-model="selectedValueTwo"
              :options="selectOptionsTwo"
              :label="'Время доставки'"
              :class="b('width-max')"
            />
          </div>
        </div>
      </div>

      <OrderRegisterCartSummary v-if="selectedTab === 0">
        <template #btn>
          <UiButton
            :size="BtnSizes.Expends"
            name="Перейти к заполнению данных"
          />
        </template>
      </OrderRegisterCartSummary>
    </div>

    <OrderRegisterMapSection v-if="selectedTab !== 0" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiAddressCard } from '~/shared/ui/ui-other/address-cards';
import { useStyle } from '~/shared/lib/style';
import { UiTabs } from '~/shared/ui/ui-form/tabs';
import { OrderRegisterMapSection } from '~/pages/order-registration/map-section';
import { BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { OrderRegisterCartSummary } from '~/pages/order-registration/cartSummary';
import { UiButton } from '~/shared/ui/ui-button/button';
import { SvgIcon } from '~/shared/ui/svg';
import { UiInput } from '~/shared/ui/ui-input/input';
import { FormTextarea } from '~/shared/ui/ui-form/textarea';
import { UiSelectTwo } from '~/shared/ui/ui-input/select-two';
// import { useOrderRegistrationStore } from '~/entities/checkout/store.ts';

const { b } = useStyle('order-registration-legal-entity-delivery');

// const orderRegistrationStore = useOrderRegistrationStore();

const selectedTab = ref<TabIndex>(0);
type TabIndex = 0 | 1;
const TABS = [
  {
    string: 'Доставка курьером',
    subString: 'С 27 сентября бесплатно',
    mobString: 'Доставка курьером',
    mobSubString: 'С 25.09 бесплатно',
  },
  {
    string: 'Самовывоз из магазина',
    subString: 'С 28 сентября бесплатно',
    mobString: 'Самовывоз',
    mobSubString: 'С 25.09 бесплатно',
  },
] as const;

const inputValueStreet = ref('');
const inputValueFlat = ref('');
const inputValueFloor = ref('');
const inputValueEntrance = ref('');

const comment = ref('');
const commentError = ref('');

const error = ref('');

const selectOptions = [
  { label: 'Сегодня, 20 декабря', value: '1' },
  { label: 'Завтра, 21 декабря', value: '2' },
  { label: 'Понедельник, 22 декабря', value: '3' },
  { label: 'Вторник, 23 декабря', value: '4' },
  { label: 'Среда, 24 декабря', value: '5' },
];

const selectOptionsTwo = [
  { label: '11:00 - 12:00', value: '1' },
  { label: '12:00 - 13:00', value: '2' },
  { label: '13:00 - 14:00', value: '3' },
  { label: '14:00 - 15:00', value: '4' },
  { label: '15:00 - 16:00', value: '5' },
];

const selectedValue = ref('');
const selectedValueTwo = ref('');
</script>

<style scoped lang="scss">
$block: 'order-registration-legal-entity-delivery';

.#{$block} {
  &__tabs-block {
    display: flex;
    flex-direction: column;

    @include tablet {
      align-items: start;
      justify-content: space-between;
      flex-direction: row;
    }
  }

  &__tabs {
    &--map {
      width: 555px;
    }
  }

  &__city {
    font-family: Manrope, serif;
    display: flex;
    padding: 10px 16px;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;
    border-radius: 16px;
    background-color: color('soft-violet');
    width: 340px;
  }

  &__courier-data {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__head-text {
    color: color('text-pr');
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */
    margin-bottom: 12px;
    margin-top: 20px;
    font-size: 22px;

    @include tablet {
      font-size: 24px;
      margin-top: 28px;
    }
  }

  > h4 {
    color: color('text-pr');
    font-size: 18px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 25.2px */
  }

  &__secondary-text {
    color: color('dark-grey');
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
  }

  &__flat-floor-entrance,
  &__delivery-time {
    display: flex;
    gap: 12px;
  }

  &__delivery-time {
    flex-direction: column;

    @include tablet {
      flex-direction: row;
    }
  }

  &__width-max {
    width: 100%;
  }
}
</style>
