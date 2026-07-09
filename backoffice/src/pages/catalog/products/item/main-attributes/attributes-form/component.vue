<template>
  <div :class="b()">
    <div :class="b('columns')">
      <div :class="b('column')">
        <component
          v-for="attr in leftAttributes"
          :key="attr.id"
          :is="fieldComponent(attr)"
          :attribute="attr"
          :class="b('field-row')"
          :disabled="disabled"
        />
      </div>

      <div :class="b('column')">
        <component
          v-for="attr in rightAttributes"
          :key="attr.id"
          :is="fieldComponent(attr)"
          :attribute="attr"
          :class="b('field-row')"
          :disabled="disabled"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { MainAttribute } from '@/pages/catalog/products/item/store/mainAttributes.ts';
import { AttributeInfoDtoColumnEnum, BaseAttributeDtoTypeEnum } from '@/api/generated/product';
import NotFoundField from './fields/not-found-field.vue';
import StringField from './fields/string-field.vue';
import DictionaryField from './fields/dictionary-field.vue';
import BooleanField from './fields/boolean-field.vue';
import RangeField from './fields/range-field.vue';
import HtmlField from './fields/html-field.vue';
import ListField from './fields/list-field.vue';
import DateField from './fields/date-field.vue';
import NumberField from './fields/number-field.vue';

const props = defineProps({
  attributes: {
    type: Array as PropType<Array<MainAttribute>>,
    default: () => [],
  },

  disabled: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('product-attributes-form');

const leftAttributes = computed(() => {
  return props.attributes.filter((attr) => attr.column !== AttributeInfoDtoColumnEnum.Right);
});

const rightAttributes = computed(() => {
  return props.attributes.filter((attr) => attr.column === AttributeInfoDtoColumnEnum.Right);
});

function fieldComponent(attribute: MainAttribute) {
  switch (attribute.type) {
    case BaseAttributeDtoTypeEnum.String:
      return StringField;
    case BaseAttributeDtoTypeEnum.Dictionary:
      return DictionaryField;
    case BaseAttributeDtoTypeEnum.Boolean:
      return BooleanField;
    case BaseAttributeDtoTypeEnum.Range:
      return RangeField;
    case BaseAttributeDtoTypeEnum.Html:
      return HtmlField;
    case BaseAttributeDtoTypeEnum.List:
      return ListField;
    case BaseAttributeDtoTypeEnum.Date:
      return DateField;
    case BaseAttributeDtoTypeEnum.Number:
      return NumberField;
    default:
      return NotFoundField;
  }
}
</script>

<style scoped lang="scss">
.product-attributes-form {
  &__columns {
    display: grid;
    gap: 16px;
    grid-template-columns: 1fr 1fr;
  }

  &__column {
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0 0 16px 0 color('black', 0.07);
    background-color: color('white');
  }

  &__field-row + &__field-row {
    margin-top: 24px;
  }
}
</style>
