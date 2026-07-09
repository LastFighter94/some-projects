<template>
  <q-input
    ref="inputRef"
    v-model="value"
    standout="bg-inverted text-primary"
    class="ser-form-input"
    input-class="ser-form-input-class"
    bg-color="form-input"
    label-color="tertiary"
    hide-bottom-space
    readonly
    :input-style="textInputColor"
    :rules="rules"
    :disable="props.disabled"
  >
    <template v-slot:prepend>
      <q-icon name="event" class="cursor-pointer"> </q-icon>
    </template>
    <q-popup-proxy
      ref="popup"
      transition-show="scale"
      transition-hide="scale"
      :cover="cover"
    >
      <div class="flex">
        <q-date
          v-model="value"
          :mask="props.mask"
          :disable="props.disabled"
          minimal
          today-btn
          color="accent"
          :options="dateOptions"
          @update:model-value="popup.hide()"
        >
          <div class="row items-center justify-end">
            <q-btn
              v-close-popup
              :label="props.closeLabel"
              color="accent"
              flat
            />
          </div>
        </q-date>
        <div v-if="isOtherFunctionalSlotExist === true" class="q-px-md">
          <slot name="otherFunctional"></slot>
        </div>
      </div>
    </q-popup-proxy>
  </q-input>
</template>

<script setup lang="ts">
import { ref, computed, useSlots, SetupContext } from 'vue';
import { QDateProps } from 'quasar/dist/types';

const emit = defineEmits(['update:model-value']);

const props = withDefaults(
  defineProps<{
    modelValue: string;
    required?: boolean | string;
    rules?: Array<(val: string) => true | string>;
    mask?: string;
    closeLabel?: string;
    dateOptions?: QDateProps['options'];
    disabled?: boolean;
    cover?: boolean;
  }>(),
  {
    mask: 'DD.MM.YYYY',
    closeLabel: 'Закрыть',
    disabled: false,
    cover: true,
  },
);

const slots: SetupContext['slots'] = useSlots();

const popup = ref();

// eslint-disable-next-line
const inputRef = ref<any>();

const value = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val),
});

const textRequired = computed(() =>
  typeof props.required === 'string'
    ? props.required
    : 'Обязательно для заполнения',
);

const textInputColor = computed(() => {
  const primary = '#151b21';
  const tertiary = '#6c869e';
  return `color: ${props.modelValue ? primary : tertiary};`;
});

const rules = computed(() => {
  const result = props.rules ?? [];
  if (props.required) {
    result.push((val) => (val && val.length > 0) || textRequired.value);
  }
  return result;
});

const isOtherFunctionalSlotExist = computed(() => !!slots.otherFunctional);

const resetValidation = () => {
  inputRef.value?.resetValidation();
};

defineExpose({
  resetValidation,
});
</script>

<style scoped lang="scss"></style>

<style scoped lang="scss">
.ser-form-input {
  border-radius: 8px;
  overflow: hidden;

  .q-field__control:before {
    background-color: transparent !important;
    background: transparent !important;
    opacity: 0 !important;
  }

  .q-field__native:hover,
  .q-field__control:hover,
  .q-field__inner:hover {
    background-color: inherit;
    border-color: inherit;
    box-shadow: none !important;
  }

  .q-input__inner {
    border-radius: 8px !important;
    overflow: hidden !important;
  }

  .q-placeholder {
    color: $tertiary;
  }
}

.ser-form-input.q-field--standout.q-field--highlighted .q-field__control {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: none !important;
}

.ser-form-input-class {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: none !important;
}
</style>
