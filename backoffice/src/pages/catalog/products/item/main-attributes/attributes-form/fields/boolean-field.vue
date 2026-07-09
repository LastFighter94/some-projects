<template>
  <div :class="b()">
    <formLabel
      :label="attribute?.name as string"
      :is-required="isRequired"
      :tooltip-text="attribute?.hint"
    />
    <div :class="b('radio-group')">
      <formRadio
        label="Да"
        v-model:value="localValue"
        :model-value="true"
        :disabled="disabled"
        @update:value="mainAttributesStore.validationTouch(attribute?.id as string);"
      />

      <formRadio
        label="Нет"
        v-model:value="localValue"
        :model-value="false"
        :disabled="disabled"
        @update:value="mainAttributesStore.validationTouch(attribute?.id as string);"
      />

      <formRadio
        v-if="!isRequired"
        label="Нет значения"
        v-model:value="localValue"
        :model-value="null"
        :disabled="disabled"
        @update:value="mainAttributesStore.validationTouch(attribute?.id as string);"
      />
    </div>

    <formError
      v-if="errorMessages[attribute?.id as string]"
      :text="errorMessages[attribute?.id as string] || ''"
    />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed, onMounted } from 'vue';
import { FieldProps, formAttrValue } from './model.ts';
import { formLabel } from '@/components/form/label';
import { formRadio } from '@/components/form/radio';
import { useMainAttributesStore } from '@/pages/catalog/products/item/store/mainAttributes.ts';
import { BooleanAttributeDto, BooleanAttributeValueDto, GetAttributeById200Response } from '@/api/model/product.ts';
import { useStyle } from '@/utils/style.ts';
import { formError } from '@/components/form/error';

const props = defineProps(FieldProps);

const { b } = useStyle('boolean-field');

const mainAttributesStore = useMainAttributesStore();
const { rules, errorMessages } = storeToRefs(mainAttributesStore);

const isRequired = computed((): boolean => {
  const id = props.attribute?.id || '';

  if (!Array.isArray(rules.value[id])) {
    return false;
  }

  return (rules.value[id] as Array<string>).includes('required');
});

const localValue = computed({
  get() {
    const attr = mainAttributesStore.getValue(props.attribute as GetAttributeById200Response) as BooleanAttributeValueDto;
    return attr.value;
  },
  set(value: boolean) {
    const attrValue = formAttrValue(props.attribute as GetAttributeById200Response, value);
    mainAttributesStore.setValue(attrValue);
  },
});

onMounted(() => {
  const { defaultValue } = (props.attribute as BooleanAttributeDto);

  if (isValidValue(defaultValue as boolean) && !isValidValue(localValue.value)) {
    localValue.value = defaultValue as boolean;
  }
});

function isValidValue(value: boolean | null) {
  return typeof value === 'boolean' || value === null;
}
</script>

<style scoped lang="scss">
.boolean-field {
  &__radio-group {
    display: flex;

    & label {
      margin-top: 4px;
      margin-right: 40px;
    }
  }
}
</style>
