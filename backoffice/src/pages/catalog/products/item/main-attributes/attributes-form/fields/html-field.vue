<template>
  <div :class="b()">
    <formEditor
      v-model:value="localValue"
      :label="attribute?.name as string"
      :rules="rules[attribute?.id as string] || []"
      :error-message="errorMessages[attribute?.id as string] || ''"
      :tooltip-text="attribute?.hint"
      :maxlength="(attribute as StringAttributeDto)?.maxNumberSymbols || 0"
      :class="b('item')"
      :disabled="disabled"
      @update:value="mainAttributesStore.validationTouch(attribute?.id as string);"
    />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { FieldProps, formAttrValue } from './model.ts';
import { useMainAttributesStore } from '@/pages/catalog/products/item/store/mainAttributes.ts';
import { GetAttributeById200Response, StringAttributeDto, StringAttributeValueDto } from '@/api/model/product.ts';
import { formEditor } from '@/components/form/editor';

const props = defineProps(FieldProps);

const { b } = useStyle('html-field');

const mainAttributesStore = useMainAttributesStore();
const { rules, errorMessages } = storeToRefs(mainAttributesStore);

const localValue = computed({
  get() {
    const attr = mainAttributesStore.getValue(props.attribute as GetAttributeById200Response) as StringAttributeValueDto;
    return attr.value;
  },
  set(value: string) {
    const attrValue = formAttrValue(props.attribute as GetAttributeById200Response, value);
    mainAttributesStore.setValue(attrValue);
  },
});
</script>

<style scoped lang="scss">
.html-field {
  display: block;
}
</style>
