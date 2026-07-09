<template>
  <div :class="b(true)">
    <div :class="b('levels-block-container')">
      <div v-for="level in levels" :key="level.name" :class="b('level-block')">
        <div :class="b('gray-block')">
          <h2 :class="b('title')">{{ level.name }}</h2>
          <p :class="b('description')">{{ level.desc }}</p>
        </div>
        <ul :class="b('bonuses-list')">
          <li
            v-for="item in level.items"
            :key="item.label"
            :class="b('bonus-line')"
          >
            <div
              :class="b('bonus-value')"
              :style="{ background: level.color }"
              v-html="item.value"
            />
            <div :class="b('bonus-label')">{{ item.label }}</div>
          </li>
        </ul>
      </div>
    </div>

    <p :class="b('postscript')">
      * Статус присваивается участникам программы лояльности старше 55 лет
      (возраст указан в анкете при регистрации карты ГОРЗДРАВ) или при
      достижении участником суммы покупок от 10 000 Р. Подробнее в Правилах
      Программы.
    </p>
    <p :class="b('postscript')">** {{ $t('bonusProgram.days30') }}</p>
    <p :class="b('postscript')">*** {{ $t('bonusProgram.days90') }}</p>
    <p :class="b('postscript')">
      **** Каждую последнюю пятницу месяца для пенсионеров
      <br />
      В период проведения акции начисляется 10% бонусами.
    </p>

    <FormButton
      :class="b('button-details')"
      @click="navigateTo(routerPath.loyaltyProgram())"
    >
      {{ $t('bonusProgram.loyaltyDetails') }}
    </FormButton>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { levels } from '@/pages/loyalty-card/components/about-levels/model';
import { FormButton } from '@/shared/ui/form/button';
import { routerPath } from '@/router';

const { b } = useStyle('loyalty-card-about-levels');
</script>

<style scoped lang="scss">
$block: loyalty-card-about-levels;

.#{$block} {
  &__levels-block-container {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
    width: 100%;
    margin-bottom: 48px;

    @include tablet {
      flex-direction: row;
    }
  }

  &__level-block {
    position: relative;
    width: 100%;

    @include tablet {
      width: 50%;
    }
  }

  &__gray-block {
    position: relative;
    height: 160px;
    padding: 28px;
    border-radius: 16px;
    background: color(blue-gray-fon);
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  &__bonuses-list {
    list-style-type: none;
    padding: 0 8px 0 0;
    margin-top: 24px;

    @include tablet {
      padding: 0 8px 0 28px;
    }
  }

  &__bonus-line {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__bonus-value {
    @include fontMedRegular;
    line-height: 24px;
    color: color(white-light);
    padding: 3px 6px 2px;
    border-radius: 4px;
    text-align: center;
    min-width: 44px;
    max-width: 63px;
  }

  &__bonus-label {
    @include fontCapture;
    line-height: 20px;

    @include tablet {
      @include fontRegular;
      line-height: 24px;
    }
  }

  &__title {
    @include fontH4;
    line-height: 28px;
    margin-bottom: 4px;

    @include tablet {
      @include fontMedH1Little;
      line-height: 44px;
    }
  }

  &__description {
    @include fontMedCapture;
    line-height: 20px;

    @include tablet {
      @include fontH4;
      line-height: 28px;
    }
  }

  &__button-details {
    margin-top: 36px;
  }

  &__postscript {
    @include fontRegular;
    line-height: 24px;
    margin-bottom: 10px;
    color: color(grey-dim);
  }

  :deep(.form-button--theme--gz.form-button--size--medium) {
    @include fontMedRegular;
    line-height: 24px !important;
    padding: 12px 46px !important;
    border-radius: 4px !important;
  }
}
</style>
