<template>
  <q-select
    ref="refSelect"
    v-model="value"
    standout="bg-form-input text-accent"
    bg-color="form-input"
    class="ser-form-select"
    color="accent"
    label-color="tertiary"
    hide-bottom-space
    :rules="rules"
    :options="options"
    @focus="isOpen = true"
    @blur="isOpen = false"
    @add="handleAdd"
    @remove="handleRemove"
    :disable="props.disabled"
  >
    <q-tooltip
      v-if="Array.isArray(value) && !isOpen && value?.length > maxCount"
      class="bg-navbar text-weight-medium"
      style="
        font-size: 13px;
        max-width: 250px !important;
        white-space: pre-line;
      "
    >
      {{ tooltipLabel }}
    </q-tooltip>

    <template v-slot:selected-item="scope">
      <!-- Список элементов  -->
      <div v-if="scope.index < maxCount">
        <span>{{ scope.opt.label ?? scope.opt }}</span>
        <template v-if="Array.isArray(value)">
          <span v-if="scope.index < value.length - 1">,&nbsp;</span>
        </template>
      </div>
      <!-- Бейдж если элементов много -->
      <div v-if="Array.isArray(value) && scope.index === maxCount">
        <q-badge
          rounded
          color="tertiary"
          :label="`+${value.length - maxCount}`"
        />
      </div>
    </template>

    <template v-slot:option="scope">
      <q-item v-bind="scope.itemProps" class="text-primary">
        <q-item-section :class="[{ 'text-weight-medium': scope.selected }]">
          <q-item-label>{{ scope.opt.label ?? scope.opt }}</q-item-label>
        </q-item-section>
        <q-item-section v-if="scope.selected" avatar>
          <q-icon name="check" />
        </q-item-section>
      </q-item>
    </template>

    <template v-slot:no-option>
      <slot name="no-option" />
    </template>
  </q-select>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';

const emit = defineEmits(['update:model-value', 'add', 'remove', 'init']);

const props = withDefaults(
  defineProps<{
    modelValue: Array<unknown> | unknown;
    required?: boolean | string;
    rules?: Array<(val: string) => true | string>;
    maxCount?: number;
    sortedSelected?: boolean;
    options: Array<{ label: string; value: unknown } | string>;
    disabled?: boolean;
  }>(),
  {
    maxCount: 2,
  },
);

const isOpen = ref(false);

// eslint-disable-next-line
const refSelect = ref<any>();

const value = computed({
  get: () =>
    props.sortedSelected && Array.isArray(props.modelValue)
      ? [...(props.modelValue ?? [])]?.sort()
      : props.modelValue,
  set: (val) => emit('update:model-value', val),
});

const textRequired = computed(() =>
  typeof props.required === 'string'
    ? props.required
    : 'Обязательно для заполнения',
);

const rules = computed(() => {
  const result = props.rules ?? [];
  if (props.required) {
    result.push((val) => (val && val.length > 0) || textRequired.value);
  }
  return result;
});

const tooltipLabel = computed(() => {
  if (!Array.isArray(value.value)) {
    return '';
  }
  const currentArray = value.value as Array<unknown>;
  const result = props.options
    ?.filter((el) =>
      typeof el !== 'string' && 'value' in el
        ? currentArray?.includes(el.value)
        : currentArray?.includes(el),
    )
    ?.map((el) => (typeof el !== 'string' && 'label' in el ? el.label : el))
    ?.join(', ');
  return result;
});

const handleAdd = (payload: { index: number; value: string }) => {
  emit('add', payload);
};

const handleRemove = (payload: { index: number; value: string }) => {
  emit('remove', payload);
};

const resetValidation = () => {
  refSelect.value?.resetValidation();
};

defineExpose({
  resetValidation,
});

watch(refSelect, () => {
  emit('init', refSelect.value);
});
</script>

<style scoped lang="scss"></style>

<style lang="scss">
.ser-form-select {
  border-radius: 8px;
  overflow: hidden;
  input {
    color: $secondary !important;
  }
}

.ser-form-select.q-field--standout.q-field--highlighted .q-field__native {
  color: $primary !important;
}

.ser-form-select.q-field--standout .q-field__append {
  color: $tertiary !important;
}
.ser-form-select.q-field--standout.q-field--highlighted .q-field__append {
  color: $tertiary !important;
}

// .ser-form-input-class {
//   border-radius: 8px;
//   overflow: hidden;
//   box-shadow: none !important;
// }
</style>
