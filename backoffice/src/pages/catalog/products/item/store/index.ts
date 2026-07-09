import { defineStore } from 'pinia';
import { computed, watch, ref } from 'vue';
import { useBasicDataStore } from './basicData';
import api from '@/api';
import { ProductCreateRequest, ChangeStatusRequestStatusEnum } from '@/api/generated/product';
import { useMultimediaStore } from '@/pages/catalog/products/item/store/multimedia.ts';
import { useMainAttributesStore } from '@/pages/catalog/products/item/store/mainAttributes.ts';
import { useRecommendedStore } from '@/pages/catalog/products/item/store/recommended';
import { useIsEditedForm } from '@/composables/is-edited-form';

export const useProductItemStore = defineStore('product-item', () => {
  const basicDataStore = useBasicDataStore();
  const multimediaStore = useMultimediaStore();
  const mainAttributesStore = useMainAttributesStore();
  const recommendedStore = useRecommendedStore();
  const { setEditedData, isEdited, $reset: editedFormReset, isInitialized } = useIsEditedForm();
  const isMounted = ref(false);
  const isPublished = ref(false);

  const isFormDisabled = computed(() => {
    return basicDataStore.form.status === ChangeStatusRequestStatusEnum.Checking;
  });

  const isFormValid = computed(() => {
    return basicDataStore.isValidForm && multimediaStore.isValidForm && mainAttributesStore.isValidForm && isEdited.value;
  });

  const isValidModule = computed(() => {
    const hasErrors = (errors: {[key: string]: string}) => {
      return Boolean(Object.values(errors || {}).filter(Boolean).length);
    };

    return {
      basic: hasErrors(basicDataStore.errorMessages),
      multimedia: hasErrors(multimediaStore.errorMessages),
      mainAttributes: hasErrors(mainAttributesStore.errorMessages),
    };
  });

  const percent = computed(() => {
    let percent = Math.ceil((
      basicDataStore.currentPercent
      + multimediaStore.currentPercent
      + mainAttributesStore.currentPercent
    ) / 3);

    if (percent > 100) {
      percent = 100;
    }

    return `${percent}%`;
  });

  const recalcDataIndex = ref(0);
  const recalcDataObject: {[key: string]: string} = {};
  const computedData = computed(() => {
    const dataId = `fake_${recalcDataIndex.value}`;

    const data: {[key: string]: any} = basicDataStore.sourceData();

    const multimediaData = multimediaStore.serverData();

    if (multimediaData) {
      data.media = multimediaData;
    }

    const mainAttributesData = mainAttributesStore.serverData();

    if (mainAttributesData) {
      data.attributeValues = mainAttributesData;
    }

    const recomendedData = recommendedStore.serverData();

    if (recomendedData) {
      data.recomended = { ...recomendedData };
    }

    // нужно чтоб пересчитывалось computed свойство
    recalcDataObject[dataId] = 'fake-worked';

    return data;
  });

  watch(computedData, (res) => {
    if (isMounted.value) {
      setEditedData(res);
    }
  });

  function dataChanged() {
    recalcDataIndex.value += 1;
  }

  function onMounted() {
    setEditedData(computedData.value);
    isMounted.value = true;
  }

  function reInitIsEditedForm() {
    isInitialized.value = false;

    onMounted();
  }

  function touchForm(): boolean {
    const isValidBasic = basicDataStore.touchForm();
    const isValidMultimedia = multimediaStore.touchForm();
    const isValidMainAttributes = mainAttributesStore.touchForm();

    return Boolean(isValidBasic && isValidMultimedia && isValidMainAttributes);
  }

  function resetState() {
    basicDataStore.$reset();
    multimediaStore.$reset();
    mainAttributesStore.$reset();
    recommendedStore.$reset();

    isMounted.value = false;
    isPublished.value = false;
    editedFormReset();
  }

  async function loadProduct(id: string) {
    const { data: product } = await api.product.product.findById(id);

    await recommendedStore.fetchRecommened(id);

    isPublished.value = product.existPublishedVersion || false;

    if (product.categories?.length) {
      const ids = (product.categories || []).map((cat) => cat.id);
      await loadCategoryAttributes(ids);
    }

    let labels: Array<string> = [];
    let externalCodes: Required<ProductCreateRequest['externalCodes']> = {};

    if (product.labels && product.labels.length) {
      labels = product.labels.map((label) => String(label.id));
    }

    if (product.externalCodes && product.externalCodes.length) {
      externalCodes = product.externalCodes.reduce((acc, item) => {
        if (acc && item.code && item.nsi?.id) {
          acc[item.nsi.id] = item.code;
        }

        return acc;
      }, {} as Required<ProductCreateRequest['externalCodes']>);
    }

    basicDataStore.setData({
      ...product,
      labels,
      externalCodes,
    });

    if (product.media) {
      multimediaStore.setData(product.media);
    }

    if (product.attributeValues) {
      mainAttributesStore.setData(product.attributeValues || []);
    }
  }

  // подгрузим схему атрибутов
  async function loadBaseData() {
    await mainAttributesStore.fetchMainAttributes();
  }

  // подгрузим атрибуты категорий (когда категории меняем нужно запросить снова)
  async function loadCategoryAttributes(ids: Array<string>) {
    await mainAttributesStore.fetchCategoryAttributes(ids);
  }

  async function saveProduct(id?: string) {
    const data: ProductCreateRequest = basicDataStore.serverData();

    const multimediaData = multimediaStore.serverData();

    if (multimediaData) {
      data.media = multimediaData;
    }

    const mainAttributesData = mainAttributesStore.serverData();

    if (mainAttributesData) {
      data.attributeValues = mainAttributesData;
    }

    let serverId = id;
    let product;

    if (id) {
      const res = await api.product.product.update(id, data);

      product = res.data;

      if (res.data.id) {
        serverId = res.data.id;
      }
    } else {
      const res = await api.product.product.create(data);
      product = res.data;

      if (res.data.id) {
        serverId = res.data.id;
      }
    }

    if (serverId) {
      await recommendedStore.saveData(serverId);
    }

    return product;
  }

  return {
    isFormValid,
    isValidModule,
    isFormDisabled,
    isPublished,
    percent,

    touchForm,
    loadProduct,
    saveProduct,
    resetState,
    loadBaseData,
    loadCategoryAttributes,
    onMounted,
    reInitIsEditedForm,
    dataChanged,
  };
});
