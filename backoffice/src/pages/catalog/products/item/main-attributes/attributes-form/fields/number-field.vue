<template>
  <div>
    <formInput
      :label="attribute?.name"
      :tooltip-text="attribute?.hint"
      @keydown="checkLength"
      v-model:value="localValue"
      :type="FormInputTypes.number"
      :rules="rules[attribute?.id as string] || []"
      :disabled="disabled"
      :error-message="errorMessages[attribute?.id as string] || ''"
      @blur="mainAttributesStore.validationTouch(attribute?.id as string);"
      @clear="mainAttributesStore.validationTouch(attribute?.id as string);"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { FieldProps, formAttrValue } from './model.ts';
import { formInput } from '@/components/form/input';
import {
  GetAttributeById200Response,
  NumberAttributeDto,
  NumberAttributeValueDto,
} from '@/api/model/product.ts';
import { useMainAttributesStore } from '@/pages/catalog/products/item/store/mainAttributes.ts';
import { FormInputTypes } from '@/components/form/input/model.ts';

const props = defineProps(FieldProps);

const mainAttributesStore = useMainAttributesStore();
const { rules, errorMessages } = storeToRefs(mainAttributesStore);

const localValue = computed({
  get() {
    const attr = mainAttributesStore.getValue(props.attribute as GetAttributeById200Response) as NumberAttributeValueDto;
    return String(attr.value || '');
  },
  set(value: string) {
    const attrValue = formAttrValue(props.attribute as GetAttributeById200Response, value);
    mainAttributesStore.setValue(attrValue);
  },
});

function checkLength(e: KeyboardEvent) {
  const max = (props.attribute as NumberAttributeDto)?.maxNumberSymbols || 0;

  if (!max) {
    return true;
  }

  const KEYS = {
    leftKey: 37,
    rightKey: 39,
    backspace: 8,
    deleteKey: 46,
  };

  if (e.keyCode === KEYS.backspace
    || e.keyCode === KEYS.deleteKey
    || e.keyCode === KEYS.rightKey
    || e.keyCode === KEYS.leftKey) {
    return true;
  }

  if ((e.target as HTMLInputElement).value.length >= Number(max)) {
    e.stopPropagation();
    e.preventDefault();
    return false;
  }

  return true;
}
</script>
