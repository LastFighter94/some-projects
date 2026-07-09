<template>
  <div :class="b()">
    <div
      v-for="(step, index) in orderRegistrationStore.getCurrentSteps"
      :key="index"
      :class="b('register-step')"
    >
      <span :class="b('register-step-num', stepClass(step))">
        {{ step.stepNum }}
      </span>
      <span :class="b('step-name', stepClass(step))">
        {{ step.stepNameDesktop }}
      </span>

      <div
        v-if="step.stepNum !== orderRegistrationStore.getCurrentSteps.length"
        :class="b('line', stepClass(step))"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { useOrderRegistrationStore } from '~/entities/checkout/store.ts';

const { b } = useStyle('order-register-steps-desktop');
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
</script>

<style scoped lang="scss">
$block: 'order-register-steps-desktop';

.#{$block} {
  display: flex;
  gap: 16px;

  @include tablet {
    margin-bottom: 32px;
  }

  &__register-step {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
  }

  &__register-step-num {
    border-radius: 50%;
    min-height: 40px;
    min-width: 40px;
    display: flex;
    justify-content: center;
    align-items: center;

    &--active {
      background-color: color('amethyst-purple');
      color: color('white');
    }

    &--undone {
      background-color: color('ghost-lavender');
      color: color('lavender-mist');
    }

    &--done {
      background-color: color('pale-lavender');
      color: color('amethyst-purple');
    }
  }

  &__step-name {
    white-space: nowrap;

    &--active {
      color: color('amethyst-purple');
    }

    &--undone {
      color: color('ghost-lavender');
    }

    &--done {
      color: color('amethyst-purple');
    }
  }

  &__line {
    height: 2px;
    width: 94px;

    &--active,
    &--undone {
      background-color: color('ghost-lavender');
    }

    &--done {
      background-color: color('amethyst-purple');
    }
  }
}
</style>
