<template>
  <component :is="tag" :class="b({ size })" :label="tag">
    {{ label }}

    <span
      v-if="isRequired"
      :class="b({ 'is-required': true })"
    >
      *
    </span>

    <uiTooltip
      v-if="tooltipText"
      :class="b('tooltip')"
      :text="tooltipText"
      width=""
      max-width="350px"
    />
  </component>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { uiTooltip } from '@/components/ui/tooltip';
import { FormLabelSize } from '@/components/form/label/model.ts';

defineProps({
  /**
   * Текст лейбла
   */
  label: {
    type: String,
    required: true,
  },
  /**
   * Подсвечиваем то что поле обязательное
   */
  isRequired: {
    type: Boolean,
    defaulf: false,
  },
  /**
   * Показываем подсказку
   */
  tooltipText: {
    type: String,
    default: '',
  },
  /**
   * Тег компонента
   */
  tag: {
    type: String,
    default: 'label',
  },
  /**
   * Размер
   */
  size: {
    type: String as PropType<FormLabelSize>,
    validator: (val: FormLabelSize) => Object.values(FormLabelSize).includes(val),
    default: FormLabelSize.small,
  },
});

const { b } = useStyle('form-label');
</script>

<style scoped lang="scss">
.form-label {
  color: color(primary-black);
  display: flex;
  align-items: center;

  &--size--extraSmall {
    @include font12;
  }

  &--size--small {
    @include font14;
  }

  &--size--medium {
    @include fontSemi16;
  }

  &--size--large {
    @include font18;
  }

  &--is-required {
    color: color(secondary-red);
    margin-left: 2px;
  }

  &__tooltip {
    margin-left: 2px;
  }
}
</style>
