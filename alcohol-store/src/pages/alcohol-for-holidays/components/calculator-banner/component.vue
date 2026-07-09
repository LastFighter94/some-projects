<template>
  <div :class="b()">
    <div :class="b('text-section')">
      <h2>Калькулятор алкоголя</h2>

      <span>
        Поможем рассчитать и подобрать алкоголь для мероприятия. Калькулятор
        алкоголя позволяет рассчитать ориентировочный объем алкоголя
      </span>

      <div :class="b('btn-calc')">
        <UiButton
          name="Рассчитать"
          :size="BtnSizes.Expends"
          :color="BtnColors.AmethystPurple"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
// import searchLogo from '~/assets/icons/search-icon.svg';

const { b } = useStyle('calculator-banner');
</script>

<style scoped lang="scss">
$block: 'calculator-banner';

.#{$block} {
  display: flex;
  border-radius: 24px;
  background-color: color('soft-violet');
  flex-direction: column;
  padding: 20px;
  height: 320px;
  justify-content: end;
  background-image: url('@/assets/images/intersect-little.png');
  background-position: top right;
  background-size: auto 20%;
  background-repeat: no-repeat;

  @include small-tablet {
    background-size: auto 30%;
  }

  &__text-section {
    > h2 {
      font-size: 24px;
      font-style: normal;
      font-weight: 700;
      color: color('text-pr');
      margin-bottom: 12px;
      width: 80%;
      line-height: 130%; /* 46.8px */

      @include tablet {
        font-size: 36px;
        line-height: 130%; /* 52px */
        margin-bottom: 16px;
        width: 100%;
      }
    }

    > span {
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 140%; /* 19.6px */
      color: color('dark-grey');

      @include tablet {
        letter-spacing: 0.16px;
      }
    }

    @include tablet {
      width: 50%;
    }

    @include small-desktop {
      padding-right: 100px;
    }
  }

  @include tablet {
    justify-content: center;
    align-items: end;
    padding: 40px;
    border-radius: 16px;
    height: 266px;
    background-image: url('@/assets/images/intersect.png');
    background-position: left;
    background-size: auto 100%;
    background-repeat: no-repeat;
  }

  &__btn-calc {
    margin-top: 16px;

    @include tablet {
      width: 252px;
      margin-top: 28px;
    }
  }
}
</style>
