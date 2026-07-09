import { ref, computed, watch } from 'vue';
import { defineStore } from 'pinia';
import { initVuelidate } from '@/utils/validations';
import { AbstractProductCreateRequest } from '@/api/generated/product';
import { mapByKeys } from '@/helpers/object.ts';
import api from '@/api';
import { useIsEditedForm } from '@/composables/is-edited-form';

function initState(data: Partial<AbstractProductCreateRequest> = {}) {
  const source = {
    id: '',
    name: '',
    url: '',
    status: 'NEW',
    productIds: [''],
    attributeIds: [],
  };

  return mapByKeys(source, data);
}

export const useAbstractProductItemStore = defineStore('abstract-product-item', () => {
  const isMounted = ref(false);

  const rules = ref({
    name: ['required'],
    url: ['urlPath'],
    productIds: ['required', 'requiredArray'],
    attributeIds: ['required', 'requiredArray'],
  });

  const form = ref(initState());

  const { isValidForm, errorMessages, validationTouch, touchForm, recalcComputed } = initVuelidate(rules.value, form);

  const { setEditedData, isEdited, $reset: editedFormReset } = useIsEditedForm();

  const isFormValid = computed(() => {
    return isValidForm.value && isEdited.value;
  });

  watch(form, (res) => {
    if (isMounted.value) {
      setEditedData(res);
    }
  }, { deep: true });

  function onMounted() {
    setEditedData(form.value);

    isMounted.value = true;
  }

  async function loadProduct(id: string) {
    const { data } = await api.product.abstractProduct.findById2(id as string);
    // @ts-ignore
    form.value = mapByKeys(form.value, data);

    const productIds = data.products?.map((item) => item.rootId);
    const attributeIds = data.attributes?.map((item) => item.id);

    if (productIds?.length) {
      form.value.productIds = productIds;
    }

    if (attributeIds?.length) {
      form.value.attributeIds = attributeIds;
    }

    const oldUrl = form.value.url;
    form.value.url = '';

    // извращения чтоб заработала валидация
    setTimeout(() => {
      form.value.url = oldUrl;
      recalcComputed();
    }, 200);
  }

  async function saveProduct(id?: string) {
    const data: AbstractProductCreateRequest = {
      name: form.value.name,
      url: form.value.url,
    };

    const productIds = form.value.productIds?.filter((item: string) => item);
    const attributeIds = form.value.attributeIds?.filter((item: string) => item);

    if (productIds) {
      data.productRootIds = productIds;
    }

    if (attributeIds) {
      data.attributeIds = attributeIds;
    }

    let product;

    if (id) {
      product = await api.product.abstractProduct.update3(id, data);
    } else {
      product = await api.product.abstractProduct.create3(data);
    }

    return product.data;
  }

  function $reset() {
    form.value = initState();
    isMounted.value = false;
    editedFormReset();
  }

  return {
    isValidForm,
    errorMessages,
    form,
    rules,
    isFormValid,
    validationTouch,
    touchForm,
    loadProduct,
    saveProduct,
    $reset,
    onMounted,
  };
});
