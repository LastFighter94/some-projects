<template>
  <div :class="b()" @click="isOpen = !isOpen">
    <div :class="b('header')">
      <div>
        <SvgIcon name="svgPercentage" />
        Промокоды и бонусы
      </div>

      <SvgIcon
        name="svgArrowDown"
        :class="b('svgArrowIcon', { upsideDown: isOpen })"
      />
    </div>

    <UiInput
      v-if="isOpen"
      v-model="promoValue"
      label=""
      placeholder=""
      :error-text="error"
      :error="!!error"
      :success="success"
      :success-text="successText"
      autocomplete="on"
      input-type="text"
      width="100%"
      @click.stop
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { UiInput } from '~/shared/ui/input';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('catalog-device-promo-block');

const props = defineProps<{
  modelValue: string;
  error: string;
  success: boolean;
  successText?: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

const isOpen = ref(false);

const promoValue = computed({
  get: () => props.modelValue,
  set: (value: string) => {
    emit('update:modelValue', value);
  },
});
</script>

<style scoped lang="scss">
$block: 'catalog-device-promo-block';

.#{$block} {
  background-color: color('bg-interactive-subtle');
  border-radius: 16px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
    color: color('base-color');

    > div {
      display: flex;
      align-items: center;
      gap: 4px;
    }
  }

  &__svgArrowIcon {
    &--upsideDown {
      transform: rotate(180deg);
    }
  }
}
</style>
