<template>
  <FormSelect
    v-model:value="model"
    :placeholder="placeholder"
    :options="options"
    :size="FormSelectSize.medium"
    :is-loading="isLoading"
    :custom-active-label-html="customActiveLabelHtml"
    @change="onChange"
  >
    <template #item="{ option }">
      <div :class="b({ selected: option.value === model })">
        <span :class="b('value')">{{ option.label }}</span>
        <div :class="b('info')">
          <span v-if="option.data && option.data.price" :class="b('price')">
            {{ option.data.price }}
          </span>
          <div :class="b('checkbox-block')">
            <FormCheckbox
              v-if="option.value === model"
              :class="b('checkbox')"
              :value="true"
              rounded
            />
          </div>
        </div>
      </div>
    </template>
  </FormSelect>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import {
  FormSelect,
  FormSelectEvent,
  FormSelectOption,
  FormSelectSize,
  FormSelectValue,
} from '@/shared/ui/form/select';
import { useStyle } from '@/shared/lib/style.ts';
import { FormCheckbox } from '@/shared/ui/form/checkbox';

defineProps({
  options: {
    type: Array as PropType<Array<FormSelectOption>>,
    default: () => [],
  },
  placeholder: {
    type: String,
    default: '',
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
});
const model = defineModel<FormSelectValue>();
const emit = defineEmits(Object.values(FormSelectEvent));

function customActiveLabelHtml(option: FormSelectOption): string {
  const label = `<span>${option.label}</span>`;
  const price =
    option.data && option.data.price
      ? `<span style="font-weight: 700;">${option.data.price}</span>`
      : '';

  return `<div style="display: flex; justify-content: space-between;">${[label, price].join('')}</div>`;
}
function onChange() {
  emit(FormSelectEvent.change);
}

const { b } = useStyle('delivery-select');
</script>

<style scoped lang="scss">
$block: delivery-select;

.#{$block} {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;

  &:hover {
    .#{$block}__value {
      color: color(primary);
    }
  }
  &--selected {
    .#{$block}__value {
      color: color(primary);
    }
  }

  &__info {
    display: flex;
    align-items: center;
  }
  &__value,
  &__price {
    line-height: 1;
    color: color(mine-shaft);
  }
  &__price {
    font-weight: 700;
    margin-right: 12px;
  }
  &__checkbox {
    margin-top: -3px;
  }
  &__checkbox-block {
    width: 18px;
  }
}
</style>
