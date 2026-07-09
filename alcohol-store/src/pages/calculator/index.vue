<template>
  <div :class="b()">
    <UiContainer :with-paddings="false">
      <CalculatorWidget />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { UiContainer } from '~/shared/ui/blocks/container';
import { CalculatorWidget } from '~/pages/calculator/components/widget';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('calculator');
</script>

<style scoped lang="scss">
$block: 'calculator';

.#{$block} {
  &__breadcrumbs {
    margin: 20px 0 0 16px;

    @include tablet {
      margin-top: 32px;
    }
  }
}
</style>
