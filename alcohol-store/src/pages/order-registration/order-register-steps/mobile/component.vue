<template>
  <div :class="b()">
    <div
      v-for="(step, index) in orderRegistrationStore.getCurrentSteps"
      :key="index"
      :class="
        b(
          `register-step-${orderRegistrationStore.isIndividual ? 'individual' : 'legalEntity'}`,
          {
            ...stepClass(step),
            ...stepNumClassName(step.stepNum as StepKey),
            last:
              step.stepNum === orderRegistrationStore.getCurrentSteps.length,
          },
        )
      "
    >
      <span :class="b('step-name')">
        {{ step.stepNameMobile }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { useOrderRegistrationStore } from '~/entities/checkout/store.ts';

const { b } = useStyle('order-register-steps-mobile');
const orderRegistrationStore = useOrderRegistrationStore();

const stepClass = (step: {
  state: {
    active: boolean;
    undone: boolean;
    done: boolean;
  };
}) => {
  return {
    active: step.state.active,
    undone: step.state.undone,
    done: step.state.done,
  };
};

type StepKey = 1 | 2 | 3 | 4;

const stepNumClassName = (stepNum: StepKey) => {
  const stepClassByNumber = {
    1: { one: true },
    2: { two: true },
    3: { three: true },
    4: { four: true },
  } as const;

  return stepClassByNumber[stepNum]; // теперь ошибок нет
};
</script>

<style scoped lang="scss">
$block: 'order-register-steps-mobile';

@mixin mixin-active-undone-done-colors(
  $color-active,
  $color-undone: null,
  $color-done: null
) {
  &.order-register-steps-mobile__register-step-individual--active,
  &.order-register-steps-mobile__register-step-legalEntity--active {
    background-color: $color-active;
    color: color('white');

    &::after {
      border-left-color: $color-active;
    }
  }

  @if $color-undone {
    &.order-register-steps-mobile__register-step-individual--undone,
    &.order-register-steps-mobile__register-step-legalEntity--undone {
      background-color: $color-undone;
      color: color('lavender-mist');

      &::after {
        border-left-color: $color-undone;
      }
    }
  }

  @if $color-done {
    &.order-register-steps-mobile__register-step-individual--done,
    &.order-register-steps-mobile__register-step-legalEntity--done {
      background-color: $color-done;
      color: color('amethyst-purple');

      &::after {
        border-left-color: $color-done;
      }
    }
  }
}

@mixin state-colors($bg-color) {
  background-color: $bg-color;
  &::after {
    border-left-color: red;
  }
}

.#{$block} {
  display: flex;
  margin-bottom: 24px;
  margin-top: 20px;
  width: 100%;
  overflow: hidden;

  &__register-step-individual,
  &__register-step-legalEntity {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 14px;
    font-weight: 600;
    line-height: 140%;
    position: relative;
    height: 30px;
    width: 100%;
    padding: 8px 8px 8px 24px;

    &.order-register-steps-mobile__register-step-individual--last::after,
    &.order-register-steps-mobile__register-step-legalEntity--last::after {
      display: none;
      content: none; // на всякий случай
    }
  }

  &__register-step-individual--one,
  &__register-step-legalEntity--one {
    padding: 8px 8px 8px 14px;
    @include mixin-active-undone-done-colors(
      color('amethyst-purple'),
      null,
      color('ghost-lavender')
    );
  }

  &__register-step-individual--two,
  &__register-step-legalEntity--two {
    @include mixin-active-undone-done-colors(
      color('amethyst-purple'),
      color('lavender-mist-low'),
      color('ice-moon')
    );
  }

  &__register-step-individual--three {
    @include mixin-active-undone-done-colors(
      color('amethyst-purple'),
      color('light-grey'),
      color('ghost-lavender')
    );
  }

  &__register-step-legalEntity--three {
    @include mixin-active-undone-done-colors(
      color('amethyst-purple'),
      color('white-tab'),
      color('ghost-lavender')
    );
  }

  &__register-step-legalEntity--four {
    @include mixin-active-undone-done-colors(
      color('amethyst-purple'),
      color('light-grey')
    );
  }

  &__register-step-individual--three,
  &__register-step-legalEntity--four {
    padding: 8px 24px 8px 24px;
  }

  &__register-step-individual--one::after,
  &__register-step-individual--two::after,
  &__register-step-individual--three::after,
  &__register-step-legalEntity--one::after,
  &__register-step-legalEntity--two::after,
  &__register-step-legalEntity--three::after,
  &__register-step-legalEntity--four::after {
    content: '';
    position: absolute;
    top: 50%;
    right: -13px;
    transform: translateY(-50%);
    width: 0;
    height: 0;
    border-top: 15px solid transparent;
    border-bottom: 15px solid transparent;
    background-color: transparent;
    border-left: 14px solid transparent;
    z-index: 1;
  }

  &__step-name {
    white-space: nowrap;
  }
}
</style>
