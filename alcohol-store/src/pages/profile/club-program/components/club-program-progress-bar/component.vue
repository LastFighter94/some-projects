<template>
  <div :class="b()">
    <UiMultiRangeSelector :model-value="1" />
  </div>
</template>

<script setup lang="ts">
import { UiMultiRangeSelector } from '~/shared/ui/multi-range-selector';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('club-program-progress-bar');
</script>

<style scoped lang="scss">
$block: 'club-program-progress-bar';

.#{$block} {
  border-radius: 16px;
  background-color: color(light-grey);
  padding: 20px 22px 35px 20px;

  @include small-desktop {
    padding: 42px 24px 55px 24px;
    max-width: 677px;
  }
}
</style>
