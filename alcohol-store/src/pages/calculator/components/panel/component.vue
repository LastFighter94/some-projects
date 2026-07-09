<template>
  <div :class="b()">
    <div :class="b('body')">
      <div :class="b('body-head')">
        <p :class="b('body-title')">
          Готовая корзина <SvgIcon name="exit" @click="onExit" />
        </p>
        <p :class="b('body-text')">
          Собрали готовую корзину на ваше мероприятие на основе ваших
          предпочтений из калькулятора
        </p>
      </div>
      <div :class="b('body-content')">
        <CalculatorReadyBasket :see-all-button="false" without-max-height />
        <div ref="summaryRef" :class="b('summary')">
          <CalculatorSummary @submit="goToCart" />
        </div>
      </div>
    </div>

    <MobileFixedPriceBlock v-if="!isSummaryVisible" underline>
      <template #content>
        <div :class="b('price-block')">
          <p :class="b('price')">от 17 610 ₽</p>
          <UiButton
            :class="b('button')"
            name="В корзину и перейти"
            :size="BtnSizes.VerySlim"
            @click="onSubmit"
          />
        </div>
      </template>
    </MobileFixedPriceBlock>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { navigateTo } from 'nuxt/app';
import { routerName } from '~/router/model.ts';
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { MobileFixedPriceBlock } from '~/features/mobile-fixed-price-block';
import { CalculatorReadyBasket } from '~/pages/calculator/components/ready-basket';
import { CalculatorSummary } from '~/pages/calculator/components/summary';

const emits = defineEmits(['exit', 'to-cart']);

const summaryRef = ref<HTMLElement | null>(null);
const isSummaryVisible = ref(false);

let observer: IntersectionObserver | null = null;

function onExit() {
  emits('exit');
}

function onSubmit() {
  emits('to-cart');
}

function goToCart() {
  navigateTo(routerName.CART);
}

onMounted(async () => {
  nextTick();
  if (summaryRef.value) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isSummaryVisible.value = entry.isIntersecting;
        });
      },
      { threshold: 0.1 },
    );

    observer.observe(summaryRef.value);
  }
});

onBeforeUnmount(() => {
  if (observer && summaryRef.value) {
    observer.unobserve(summaryRef.value);
  }
});

const { b } = useStyle('calculator-mobile-panel');
</script>

<style scoped lang="scss">
$block: 'calculator-mobile-panel';

.#{$block} {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  &__body {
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
      display: flex;
      align-items: center;
      justify-content: space-between;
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

  &__summary {
    width: 100%;
  }

  &__price-block {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__price {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;
  }

  &__button {
    height: 40px;
  }

  @include small-desktop {
    display: none;
  }
}
</style>
