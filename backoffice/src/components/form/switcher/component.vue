<template>
  <label :class="b({ disabled })">
    <div
      :class="b('switcher', { disabled, active: value })">
      <div
        :class="b('circle', { active: value })"
      />
    </div>

    <formLabel
      v-if="label"
      :class="b('label')"
      :label="label"
      :tooltip-text="tooltipText"
      tag="span"
    />

    <input
      :class="b('input')"
      type="checkbox"
      ref="input"
      :data-selenium-id="dataSeleniumId"
      :disabled="disabled"
      :value="value"
      :checked="value"
      @change="toggleSwitcher"
    />
  </label>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { FormSwitcherEvent } from '@/components/form/switcher/model.ts';
import { formLabel } from '@/components/form/label';

const { b } = useStyle('form-switcher');
const emit = defineEmits(Object.values(FormSwitcherEvent));

const props = defineProps({
  /**
   * Текущее значение - в модели
   */
  value: {
    type: Boolean,
    default: false,
  },
  /**
   * Лейбл
   */
  label: {
    type: String,
    default: '',
  },
  /**
   * Задисейблить
   */
  disabled: {
    type: Boolean,
    default: false,
  },
  /**
   * Текст подсказки
   */
  tooltipText: {
    type: String,
    default: '',
  },
  /**
   * Атрибут для e2e тестов
   */
  dataSeleniumId: {
    type: String,
    default: '',
    required: false,
  },
});

const input = ref<HTMLInputElement | null>(null);

function toggleSwitcher() {
  if (props.disabled) {
    return;
  }

  emit(FormSwitcherEvent.updateValue, (input.value as HTMLInputElement).checked);
}
</script>

<style scoped lang="scss">
.form-switcher {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  user-select: none;
  cursor: pointer;

  &--disabled {
    pointer-events: none;
  }

  &__switcher {
    width: 36px;
    height: 20px;
    background-color: color('white');
    border-radius: 80px;
    position: relative;
    flex: 0 0 auto;
    transition: box-shadow 0.25s;
    box-shadow: 0 0 0 1px color(secondary-gray-2);

    &--active {
      box-shadow: 0 0 0 1px color(primary-blue);
    }

    &--disabled {
      opacity: 0.6;
    }
  }

  &__circle {
    position: absolute;
    width: 14px;
    height: 14px;
    top: 3px;
    left: 3px;
    background-color: color(secondary-gray-3, 0.7);
    border-radius: 500px;
    transition: transform 0.25s, background-color 0.25s;

    &--active {
      transform: translateX(16px);
      background-color: color(primary-blue);
    }
  }

  &__input {
    opacity: 0;
    width: 1px;
    height: 1px;
    margin: 0;
  }

  &__label {
    margin-left: 12px;
  }
}
</style>
