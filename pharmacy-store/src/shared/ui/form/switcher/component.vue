<template>
  <div :class="b({ active: value })" @click="toggle">
    <div :class="b('switcher-thumb')" />
  </div>
</template>

<script setup lang="ts">
import { defineEmits } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { FormSwitcherEvents } from '@/shared/ui/form/switcher/model';

const props = defineProps({
  /**
   * v-model:value
   */
  value: {
    type: Boolean,
    default: false,
  },
});

function toggle() {
  emit(FormSwitcherEvents.updateValue, !props.value);
}

const emit = defineEmits(Object.keys(FormSwitcherEvents));

const { b } = useStyle('ui-switcher');
</script>

<style scoped lang="scss">
$block: ui-switcher;

.#{$block} {
  display: flex;
  align-items: center;
  cursor: pointer;
  width: 48px;
  min-width: 48px;
  height: 24px;
  background-color: #ccc;
  border-radius: 15px;
  position: relative;
  transition: background-color 0.3s ease;

  &__switcher-thumb {
    width: 20px;
    height: 20px;
    background-color: white;
    border-radius: 50%;
    position: absolute;
    top: 2px;
    left: 2px;
    transition: transform 0.3s ease;
  }

  &--active {
    background-color: color(primary);

    .#{$block} {
      &__switcher-thumb {
        transform: translateX(24px);
      }
    }
  }
}
</style>
