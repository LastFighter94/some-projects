<template>
  <div :class="b()">
    <UiContainer>
      <p :class="b('title')">Калькулятор алкоголя</p>
      <div :class="b('wrapper')">
        <CalculatorCalculationBlock @calculate="onCalculate" />
        <CalculatorResultEmptyBlock v-if="!calculated" />
        <div v-else ref="resultBlock" :class="b('result-block')">
          <CalculatorResultBlock />
        </div>
      </div>
    </UiContainer>
    <div v-if="calculated" :class="b('body')">
      <div :class="b('body-head')">
        <p :class="b('body-title')">Готовая корзина</p>
        <p :class="b('body-text')">
          Собрали готовую корзину на ваше мероприятие на основе ваших
          предпочтений из калькулятора
        </p>
      </div>
      <div :class="b('body-content')">
        <CalculatorReadyBasket />
        <CalculatorSummary @submit="goToCart" />
      </div>
    </div>

    <div v-if="calculated" :class="b('bottom')">
      <UiContainer>
        <p :class="b('bottom-title')">Наши рекомендации</p>
        <div :class="b('recommended-products-block')">
          <CalculatorRecommendedSlider
            v-for="item in recommendedSliderData"
            :key="item.id"
            v-bind="item"
          />
        </div>
      </UiContainer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue';
import { navigateTo } from 'nuxt/app';
import { routerName } from '~/router/model.ts';
import { isPseudoMobile } from '~/shared/lib/browser';
import { useStyle } from '~/shared/lib/style';
import { UiContainer } from '~/shared/ui/blocks/container';
import { CalculatorReadyBasket } from '~/pages/calculator/components/ready-basket';
import { CalculatorResultEmptyBlock } from '~/pages/calculator/components/result-empty-block';
import { CalculatorCalculationBlock } from '~/pages/calculator/components/calculation-block';
import { CalculatorResultBlock } from '~/pages/calculator/components/result-block';
import { CalculatorSummary } from '~/pages/calculator/components/summary';
import { CalculatorRecommendedSlider } from '~/pages/calculator/components/recommended-slider';
import { recommendedSliderData } from '~/pages/calculator/components/widget/model';

const calculated = ref(false);
const resultBlock = ref<HTMLElement | null>(null);

function goToCart() {
  navigateTo(routerName.CART);
}

async function onCalculate() {
  calculated.value = true;
  await nextTick();
  if (resultBlock.value && isPseudoMobile()) {
    const top =
      resultBlock.value.getBoundingClientRect().top + window.scrollY - 60;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

const { b } = useStyle('calculator-widget');
</script>

<style scoped lang="scss">
$block: 'calculator-widget';

.#{$block} {
  &__wrapper {
    margin-top: 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include small-desktop {
      flex-direction: row;
      justify-content: space-between;
      gap: 20px;
    }
  }

  &__result-block {
    width: 100%;
  }

  &__title {
    color: color(dark-violet);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__body {
    margin-top: 40px;
    background-color: color(light-grey);
    display: flex;
    flex-direction: column;
    padding: 24px 16px;

    @include small-desktop {
      margin-top: 80px;
      padding: 40px 16px;
    }

    &-head {
      padding: 0 16px;
    }

    &-title {
      color: color(dark-violet);
      font-size: 24px;
      font-weight: 700;
      line-height: 120%;

      @include small-desktop {
        font-size: 36px;
        line-height: 130%;
      }
    }

    &-text {
      margin-top: 12px;
      color: color(dark-grey);
      font-size: 14px;
      font-weight: 500;
      line-height: 140%;

      @include small-desktop {
        font-size: 16px;
        letter-spacing: 0.16px;
      }
    }

    &-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;

      @include small-desktop {
        flex-direction: unset;
        align-items: unset;
        gap: 42px;
      }
    }
  }

  &__bottom {
    margin-top: 40px;

    @include small-desktop {
      margin-top: 80px;
    }
  }

  &__bottom-title {
    margin-bottom: 24px;
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      margin-bottom: 32px;
      font-size: 36px;
      line-height: 130%;
    }
  }

  &__recommended-products-block {
    display: flex;
    flex-direction: column;
    gap: 32px;

    @include small-desktop {
      gap: 60px;
    }
  }
}
</style>
