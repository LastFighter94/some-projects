<template>
  <div :class="b(true)">
    <div :class="b('title')">Как оформить заказ на сайте?</div>
    <div :class="b('steps')">
      <HowToOrderStepItem
        v-for="(step, index) in getSteps"
        :key="index"
        :step="step"
        :class="b('step')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import {
  orderInstructionSteps,
  orderInstructionStepsGz,
} from '@/pages/how-to-order/components/steps/model';
import { HowToOrderStepItem } from '@/pages/how-to-order/components/steps/step-item';
import { useStyle } from '@/shared/lib/style';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const getSteps = computed(() => {
  return isDefaultTheme ? orderInstructionSteps : orderInstructionStepsGz;
});

const { b } = useStyle('steps');
</script>

<style scoped lang="scss">
$block: 'steps';

.#{$block} {
}

.#{$block}--theme--gz {
  order: 1;
  margin-bottom: 25px;

  @include tablet {
    margin-bottom: 40px;
  }

  .#{$block} {
    &__title {
      @include fontH4;
      margin-bottom: 23px;
    }

    &__steps {
      display: flex;
      flex-direction: column;
      gap: 30px;

      @include small-desktop {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 350px));
      }
    }

    &__step {
      &:nth-child(3) {
        grid-column: 1 / 4;
      }
    }
  }
}

.#{$block}--theme--366 {
  order: 2;
  margin-bottom: 30px;

  .#{$block} {
    &__title {
      @include fontMedH2(1.2);
      margin-bottom: 15px;

      @include small-tablet {
        margin-bottom: 40px;
      }
    }

    &__steps {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;

      @include small-tablet {
        row-gap: 30px;
        column-gap: 15px;
      }

      @include tablet {
        column-gap: 20px;
      }
    }
  }
}
</style>
