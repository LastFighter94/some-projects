<template>
  <div :class="[b(), `ui-chip--${type}`]">
    {{ status }}
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { ChipStatuses, ChipTypes } from '~/shared/ui/chip/model';

defineProps<{
  status: ChipStatuses;
  type: ChipTypes;
}>();

const { b } = useStyle('ui-chip');
</script>

<style scoped lang="scss">
$block: 'ui-chip';

.#{$block} {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 8px;
  color: color(white);
  font-size: 12px;
  font-weight: 600;
  line-height: 130%;
  width: max-content;

  @include tablet {
    padding: 6px 10px;
  }

  &--awaiting-in-store {
    background-color: color(lavender-purple);
  }

  &--awaiting-payment {
    background-color: color(sunset-orange);
  }

  &--created {
    background-color: color(sky-blue);
  }

  &--delivery-to-store {
    background-color: color(aqua-wave);
  }

  &--handed-to-courier {
    background-color: color(royal-blue);
  }

  &--assembling {
    background-color: color(electric-violet);
  }

  &--cancelled {
    background-color: color(text-sc-two);
  }

  &--received {
    background-color: color(emerald-green);
  }
}
</style>
