<template>
  <div
    :class="b({ active: isActive, isGreyBg: !!isGreyBg })"
    role="radio"
    tabindex="0"
    :aria-checked="isActive"
    @click="select"
    @keydown.enter.space.prevent="select"
  >
    <div :class="b('slot')">
      <slot />
    </div>
    <UiRadioButton
      :value="modelValue"
      :model-value="value"
      :label="''"
      :class="b('radio-btn')"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { UiRadioButton } from '~/shared/ui/radio-button';

const props = defineProps<{
  modelValue: string | number;
  value: string | number;
  isGreyBg?: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void;
}>();

const { b } = useStyle('radio-block-feature');

const isActive = computed(() => props.modelValue === props.value);

const select = () => {
  emit('update:modelValue', props.value);
};
</script>

<style lang="scss" scoped>
$block: 'radio-block-feature';

.#{$block} {
  background-color: color('bg-base');
  border: 2px solid color('bg-base');
  display: flex;
  padding: 12px 16px;
  cursor: pointer;
  border-radius: 16px;
  align-items: start;
  position: relative;

  &--isGreyBg {
    background-color: color('bg-base');
  }

  &--active {
    background-color: color('white');
    border: 2px solid color('border-base-negative');
  }

  &--active#{&}--isGreyBg {
    background-color: color('bg-base');
    border: 2px solid color('border-base-negative');
  }

  &__slot {
    min-height: 30px;
    width: 100%;
  }

  &__radio-btn {
    position: absolute;
    right: 0;
  }
}
</style>
