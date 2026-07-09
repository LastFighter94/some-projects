import { PropType } from 'vue';
import get from 'lodash/get';
import {
  BooleanAttributeValueDto,
  DictionaryAttributeValueDto,
  GetAttributeById200Response, ListAttributeValueDto, NumberAttributeValueDto,
  ProductCreateRequestAttributeValuesInner, RangeAttributeValueDto,
  StringAttributeValueDto,
} from '@/api/model/product.ts';
import { BaseAttributeDtoTypeEnum } from '@/api/generated/product';

export const FieldProps = {
  attribute: {
    type: Object as PropType<GetAttributeById200Response>,
    required: true,
  },

  disabled: {
    type: Boolean,
    default: false,
  },
};

// сформировать объект значения для каждого типа атрибута
export function formAttrValue(attribute: GetAttributeById200Response, value: string | boolean | object | Array<string>): ProductCreateRequestAttributeValuesInner {
  switch (attribute.type) {
    case BaseAttributeDtoTypeEnum.String:
    case BaseAttributeDtoTypeEnum.Html:
    case BaseAttributeDtoTypeEnum.Date:
      return {
        attributeId: attribute.id,
        type: attribute.type,
        value,
      } as StringAttributeValueDto;
    case BaseAttributeDtoTypeEnum.Dictionary:
      return {
        attributeId: attribute.id,
        type: attribute.type,
        code: value,
      } as DictionaryAttributeValueDto;
    case BaseAttributeDtoTypeEnum.Boolean:
      return {
        attributeId: attribute.id,
        type: attribute.type,
        value,
      } as BooleanAttributeValueDto;
    case BaseAttributeDtoTypeEnum.Range:
      return {
        attributeId: attribute.id,
        type: attribute.type,
        ...(value as Record<string, any>),
      } as RangeAttributeValueDto;
    case BaseAttributeDtoTypeEnum.List:
      return {
        attributeId: attribute.id,
        type: attribute.type,
        value: value as Array<string>,
      } as ListAttributeValueDto;
    case BaseAttributeDtoTypeEnum.Number:
      return {
        attributeId: attribute.id,
        type: attribute.type,
        value: Number(value),
      } as NumberAttributeValueDto;
    default:
      return {};
  }
}

// получить значение для каждого типа атрибута
export function getValidateValue(attrValue: ProductCreateRequestAttributeValuesInner) {
  switch (attrValue.type) {
    case BaseAttributeDtoTypeEnum.String:
    case BaseAttributeDtoTypeEnum.Date:
    case BaseAttributeDtoTypeEnum.Number:
      return (attrValue as StringAttributeValueDto).value || '';
    case BaseAttributeDtoTypeEnum.Dictionary:
      return (attrValue as DictionaryAttributeValueDto).code || '';
    case BaseAttributeDtoTypeEnum.Boolean:
      return (attrValue as BooleanAttributeValueDto).value;
    case BaseAttributeDtoTypeEnum.List:
      return (attrValue as ListAttributeValueDto).value.join(',') || '';
    case BaseAttributeDtoTypeEnum.Range:
      // eslint-disable-next-line no-case-declarations
      const { from, to } = (attrValue as RangeAttributeValueDto);

      if (from && to) {
        return `${from}${to}`;
      }
      return '';
    case BaseAttributeDtoTypeEnum.Html:
      // eslint-disable-next-line no-case-declarations
      const { value } = (attrValue as StringAttributeValueDto);

      if (value) {
        let value2 = '';
        let isJSON = false;

        try {
          const value1 = JSON.parse(value);
          value2 = get(value1, 'ops.0.insert');
          isJSON = true;
        } catch (e) { /* empty */ }

        return String(isJSON ? value2 : value).trim();
      }
      return '';
    default:
      return '';
  }
}
