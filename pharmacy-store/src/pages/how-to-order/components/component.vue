<template>
  <div :class="b(true)">
    <HowToOrderIntro />
    <div :class="b('instructions')">
      <HowToOrderOffers />
      <HowToOrderSteps />
    </div>
    <HowToOrderWithPhone v-if="isDefaultTheme" />
    <HowToOrderHelp v-if="isDefaultTheme" />
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { HowToOrderHelp } from '@/pages/how-to-order/components/help';
import { HowToOrderWithPhone } from '@/pages/how-to-order/components/order-with-phone';
import { HowToOrderOffers } from '@/pages/how-to-order/components/offers';
import { HowToOrderIntro } from '@/pages/how-to-order/components/introduction';
import { HowToOrderSteps } from '@/pages/how-to-order/components/steps';
import { useStyle } from '@/shared/lib/style';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const { b } = useStyle('how-to-order');
</script>

<style scoped lang="scss">
$block: 'how-to-order';

.#{$block} {
  padding: 0 16px;

  @include tablet {
    padding: 0;
  }

  &__instructions {
    display: flex;
    flex-direction: column;
  }
}

.#{$block}--theme--gz {
  padding: 0 30px;

  @include small-desktop {
    border: 1px solid color(grey-concrete);
    padding: 50px;
  }

  .#{$block} {
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
