<template>
  <div :class="b(true)">
    <label
      v-for="(option, index) in options"
      :key="index"
      :class="b('input-label')"
    >
      <input
        :id="name"
        :class="b('radio-input')"
        type="radio"
        :name="name"
        :value="option.value"
        :checked="option.value === value"
        @input="$emit('update:value', option.value)"
      />
      <span :class="b('input-title')">{{ option.label }}</span>
    </label>
  </div>
</template>

<script setup lang="ts">
import { PropType, ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { IRadioOption } from '@/shared/ui/form/radio-buttons/model';

const props = defineProps({
  options: {
    type: Array as PropType<Array<IRadioOption>>,
    required: true,
  },
  value: {
    type: [String, Number, Boolean],
    default: () => '',
  },
  name: {
    type: String,
    required: true,
  },
});

const modelValue = ref(props.value);

watch(modelValue, (newValue) => {
  if (!newValue) {
    modelValue.value = props.options[0].value;
  }
});

defineEmits(['update:value']);
const { b } = useStyle('ui-radio-buttons');
</script>

<style lang="scss" scoped>
$block: ui-radio-buttons;

.#{$block} {
  display: flex;
  align-items: center;
  gap: 28px;

  &__radio-input {
    position: relative;
    width: 19px;
    height: 19px;
    cursor: pointer;

    &:checked {
      border: 1px solid red !important;

      &:before {
        content: '';
        display: block;
        width: 20px;
        height: 20px;
        padding: 3px;
        border-radius: 50%;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        border: 2px solid color(primary);
        background-image: linear-gradient(
            to bottom,
            color(primary),
            color(primary)
          ),
          linear-gradient(to bottom, color(white-light), color(white-light));
        background-clip: content-box, padding-box;
      }
    }
  }

  &__input-label {
    @include fontRegular;
    color: color(black-dark);
    display: flex;
    align-items: center;
    gap: 7px;
    cursor: pointer;
  }

  &__input-title {
    padding-top: 3px;
  }
}
</style>
