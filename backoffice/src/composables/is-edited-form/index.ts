import { computed, reactive, ref } from 'vue';
import cloneDeep from 'lodash/cloneDeep';
import isEqual from 'lodash/isEqual';

/**
 * Проверят изменилась форма или нет
 */
export function useIsEditedForm() {
  const initialData: Record<string, any> = reactive({});
  const isInitialized = ref(false);
  const newData: Record<string, any> = reactive({});

  // хак чтоб работал computed
  const recalcCount = ref(0);
  let recalcCountData: {[key: string]: string} = {};

  // положить данные
  function setEditedData(data: Record<string, any>) {
    if (!isInitialized.value) {
      Object.assign(initialData, {});
      Object.assign(initialData, cloneDeep(data));
      isInitialized.value = true;
    }

    Object.assign(newData, {});
    Object.assign(newData, cloneDeep(data));

    recalcCount.value += 1;
  }

  // вернет boolean редактировалась форма или нет
  const isEdited = computed(() => {
    const recId = `fake_${recalcCount.value}`;
    recalcCountData[recId] = 'fake23';
    recalcCountData = {};

    return !isEqual(initialData, newData);
  });

  function $reset() {
    Object.assign(initialData, {});
    Object.assign(newData, {});
    recalcCount.value = 0;
    isInitialized.value = false;
  }

  return {
    isEdited,
    isInitialized,

    setEditedData,
    $reset,
  };
}
