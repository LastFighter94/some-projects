<template>
  <div>
    <formInput
      :label="attribute?.name"
      :tooltip-text="attribute?.hint"
      :maxlength="(attribute as StringAttributeDto)?.maxNumberSymbols || false"
      v-model:value="localValue"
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
import { GetAttributeById200Response, StringAttributeDto, StringAttributeValueDto } from '@/api/model/product.ts';
import { useMainAttributesStore } from '@/pages/catalog/products/item/store/mainAttributes.ts';

const props = defineProps(FieldProps);

const mainAttributesStore = useMainAttributesStore();
const { rules, errorMessages } = storeToRefs(mainAttributesStore);

const localValue = computed({
  get() {
    const attr = mainAttributesStore.getValue(props.attribute as GetAttributeById200Response) as StringAttributeValueDto;
    return attr.value || '';
  },
  set(value: string) {
    const attrValue = formAttrValue(props.attribute as GetAttributeById200Response, value);
    mainAttributesStore.setValue(attrValue);
  },
});
</script>
