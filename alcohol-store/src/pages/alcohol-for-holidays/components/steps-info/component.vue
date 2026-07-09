<template>
  <div :class="b()">
    <h2 :class="b('steps-title', { desktop: true })">
      Покупайте как юридическое лицо
    </h2>
    <h2 :class="b('steps-title', { mobile: true })">Как сделать покупку</h2>

    <span :class="b('steps-descriptions', { desktop: true })">
      Если вы организуете мероприятие, то оформите заказ как юр. лицо всего за 3
      простых шага. Быстро, удобно и без лишних сложностей!
    </span>

    <span :class="b('steps-descriptions', { mobile: true })">
      Всего 3 простых шага — и ваш заказ будет оформлен. Быстро, удобно и без
      лишних сложностей!
    </span>

    <div>
      <div v-for="(step, index) in stepsArr" :key="index">
        <img
          :src="step.imageUrl"
          :alt="`${step.id + 1} шаг`"
          :class="b('step')"
        />

        <div :class="b('steps-info-block')">
          <span :class="b('steps-title-two')">{{ step.titleText }}</span>
          <span :class="b('steps-descriptions', { 'no-margin': true })">{{
            step.subText
          }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import StepOne from '~/assets/images/step1.png';
import StepTwo from '~/assets/images/step2.png';
import StepThree from '~/assets/images/step3.png';
// import searchLogo from '~/assets/icons/search-icon.svg';

const { b } = useStyle('steps-info');

const stepsArr = [
  {
    id: 0,
    imageUrl: StepOne,
    titleText: 'Добавьте товары в корзину',
    subText: 'Более 50 000 позиций на все случаи жизни',
  },
  {
    id: 1,
    imageUrl: StepTwo,
    titleText: 'Выберите пункт «Купить как юр. лицо»',
    subText: 'Укажите свои данные и оплатите заказ',
  },
  {
    id: 2,
    imageUrl: StepThree,
    titleText: 'Ожидайте получения заказа',
    subText: 'Менеджер свяжется с вами, уточнить детали',
  },
];
</script>

<style scoped lang="scss">
$block: 'steps-info';

.#{$block} {
  display: flex;
  width: 100%;
  flex-direction: column;

  > div {
    display: flex;
    width: 100%;
    gap: 20px;
    flex-direction: column;

    @include tablet {
      flex-direction: row;
    }
  }

  &__step {
    width: 100%;
  }

  &__steps-title {
    font-size: 24px;
    font-style: normal;
    font-weight: 700;
    color: color('text-pr');
    line-height: 130%; /* 46.8px */
    margin-bottom: 16px;

    @include tablet {
      font-size: 36px;
      line-height: 130%; /* 52px */
    }

    &--mobile {
      display: flex;

      @include tablet {
        display: none;
      }
    }

    &--desktop {
      display: none;

      @include tablet {
        display: flex;
      }
    }
  }

  &__steps-descriptions {
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 19.6px */
    color: color('dark-grey');
    margin-bottom: 16px;

    @include tablet {
      letter-spacing: 0.16px;
      margin-bottom: 28px;
    }

    &--mobile {
      display: flex;

      @include tablet {
        display: none;
      }
    }

    &--desktop {
      display: none;

      @include tablet {
        display: flex;
      }
    }

    &--no-margin {
      margin: 0;
    }
  }

  &__steps-title-two {
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 130%; /* 26px */
  }

  &__steps-info-block {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    align-self: stretch;

    @include tablet {
      padding: 0 24px;
    }
  }
}
</style>
