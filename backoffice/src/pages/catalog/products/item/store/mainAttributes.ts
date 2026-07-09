import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import pick from 'lodash/pick';
import { initVuelidate, Rules } from '@/utils/validations';
import {
  GetAttributeById200Response,
  ProductCreateRequestAttributeValuesInner,
} from '@/api/model/product.ts';
import api from '@/api';
import {
  AttributeInfoDto,
  BaseAttributeDtoTypeEnum,
  FullAttributeGroupDto,
  FullCategoryAttributeGroupDto,
} from '@/api/generated/product';
import { FormSelectOption } from '@/components/form/select/model.ts';
import { CategoryAttribute } from '@/pages/catalog/products/item/model.ts';
import { productDefaultGroup } from '@/helpers/shared-data.ts';
import { getValidateValue } from '@/pages/catalog/products/item/main-attributes/attributes-form/fields/model.ts';
import { getAttibuteDictionaries } from '@/composables/sync-data-options/useAttibuteDictionary.ts';

interface FormState {
  [key: string]: ProductCreateRequestAttributeValuesInner
}

export type MainAttribute = AttributeInfoDto & GetAttributeById200Response

function initState(): FormState {
  return {};
}

export const useMainAttributesStore = defineStore('main-attributes', () => {
  // правила валидации для полей
  const rules = computed(() => {
    const mainRules = mainAttributes.value.reduce((acc, item) => {
      if (item.mandatory) {
        acc[item.id as string] = ['required'];
      }
      return acc;
    }, {} as Rules);

    const categoryRules = categoryAttributes.value.reduce((acc, item) => {
      (item.attributes || []).forEach((attr) => {
        if (attr.mandatory) {
          acc[attr.id as string] = ['required'];
        }
      });

      return acc;
    }, {} as Rules);

    return {
      ...mainRules,
      ...categoryRules,
    };
  });

  // данные для валидации
  const validateValues = ref<{[key: string]: any}>({});

  const form = ref(initState());

  const dictionaryOptions = ref<{[key: string]: Array<any>}>({});

  // массив атрибутов у дефолтной группы группы товара
  const mainAttributes = ref<Array<MainAttribute>>([]);

  // массив групп (у выбранной категории товара) - в каждой группу так же массив атрибутов
  const categoryAttributes = ref<Array<CategoryAttribute>>([]);

  // хеш таблица id атрибута и типа атрибута
  const attrId2type = ref<{[key: string]: BaseAttributeDtoTypeEnum}>({});

  const { isValidForm, errorMessages, validationTouch, touchForm, currentPercent, resetValidation, recalcComputed } = initVuelidate(rules, validateValues);

  function $reset() {
    Object.keys(form.value).forEach((key) => {
      delete form.value[key];
    });

    form.value = {};

    Object.keys(validateValues.value).forEach((key) => {
      delete validateValues.value[key];
    });

    validateValues.value = {};

    Object.keys(dictionaryOptions.value).forEach((key) => {
      delete dictionaryOptions.value[key];
    });

    Object.keys(attrId2type.value).forEach((key) => {
      delete attrId2type.value[key];
    });

    dictionaryOptions.value = {};

    attrId2type.value = {};

    categoryAttributes.value = [];

    mainAttributes.value = [];

    resetValidation();
  }

  function setData(values: Array<ProductCreateRequestAttributeValuesInner> = []) {
    values.forEach((value) => {
      if (!value.type && value.attributeId) {
        const type = attrId2type.value[value.attributeId as string];

        if (type) {
          value.type = type;
        }
      }

      form.value[value.attributeId as string] = { ...value };
      validateValues.value[value.attributeId as string] = getValidateValue(value);
    });

    recalcComputed();
  }

  // подгрузим схему атрибутов
  async function fetchMainAttributes() {
    try {
      // достанем идшники для базовой группы товаров
      const { data } = await api.product.attributeGroup.getAttributeGroup(productDefaultGroup);

      // сформируем идшники
      const attributeIds = (data.attributeInfosDto || []).reduce((acc, item) => {
        acc.push(item.attributeId as string);
        return acc;
      }, [] as Array<string>);

      if (attributeIds.length) {
        // подгрузим схему атрибутов по массиву идшников
        const res = await api.product.attribute.getAttributesByIds(attributeIds);

        mainAttributes.value = (data.attributeInfosDto || []).reduce((acc, item) => {
          const attributeData = (res.data || []).find((attr) => attr.id === item.attributeId);

          if (attributeData) {
            acc.push({
              ...item,
              ...attributeData,
            });

            const id: string = attributeData.id as string || '';
            attrId2type.value[id] = attributeData.type as BaseAttributeDtoTypeEnum;
          }

          return acc;
        }, [] as Array<MainAttribute>);
      }
    } catch (e) {
      // eslint-disable-next-line
      console.error(e);
    }
  }

  async function fetchCategoryAttributes(ids: Array<string>) {
    try {
      const { data } = await api.product.categoryAttributeGroup.getAttributeGroupsByCategoryIds(ids);

      categoryAttributes.value = [];

      Object.values(data).forEach((fullGroup: FullCategoryAttributeGroupDto) => {
        (fullGroup.attributeGroups || []).forEach((group: FullAttributeGroupDto) => {
          if (group.attributes?.length) {
            categoryAttributes.value.push({
              ...pick(group, ['id', 'name', 'code']),
              attributes: (group.attributes || []).map((attr) => {
                const id: string = attr.attribute?.id as string || '';
                attrId2type.value[id] = attr.attribute?.type as BaseAttributeDtoTypeEnum;

                return ({
                  ...(attr.attribute || {}),
                  ...(attr.layoutInfo || {}),
                });
              }),
            });
          }
        });
      });
    } catch (e) {
      // eslint-disable-next-line
      console.error(e);
    }
  }

  function setValue(attrValue: ProductCreateRequestAttributeValuesInner) {
    if (!form.value[attrValue.attributeId as string]) {
      form.value[attrValue.attributeId as string] = {};
    }

    form.value[attrValue.attributeId as string] = { ...attrValue };
    validateValues.value[attrValue.attributeId as string] = getValidateValue(attrValue);
  }

  function getValue(attr: GetAttributeById200Response): ProductCreateRequestAttributeValuesInner {
    return form.value[attr.id as string] || {};
  }

  function serverData(): Array<ProductCreateRequestAttributeValuesInner> {
    const data: Array<ProductCreateRequestAttributeValuesInner> = [];

    Object.keys(form.value).forEach((key) => {
      data.push(form.value[key]);
    });

    return data;
  }

  async function fetchDictionaryOptions(dictionaryName: string, fields: Array<string>): Promise<Array<FormSelectOption>> {
    let options: Array<Record<string, any>> = [];

    if (dictionaryOptions.value[dictionaryName] && dictionaryOptions.value[dictionaryName].length) {
      return dictionaryOptions.value[dictionaryName];
    }

    try {
      const { data } = await getAttibuteDictionaries(dictionaryName);

      options = Array.isArray(data) ? data : data.items || [];
    } catch (e) {
      // eslint-disable-next-line
      console.error(e);
    }

    const result = options.map((option) => {
      const value = fields.map((field) => option[field]).filter(Boolean).join(' ');

      return {
        label: value,
        value,
      };
    }).sort((a, b) => {
      const first = a.label.trim().toLowerCase();
      const second = b.label.trim().toLowerCase();

      if (first < second) {
        return -1;
      }
      if (first > second) {
        return 1;
      }

      return 0;
    });

    dictionaryOptions.value[dictionaryName] = result;

    return result;
  }

  return {
    form,
    rules,
    validateValues,
    mainAttributes,
    categoryAttributes,
    attrId2type,

    isValidForm,
    errorMessages,
    currentPercent,

    getValue,
    setValue,
    setData,
    validationTouch,
    touchForm,
    $reset,
    fetchMainAttributes,
    serverData,
    fetchDictionaryOptions,
    fetchCategoryAttributes,
  };
});
