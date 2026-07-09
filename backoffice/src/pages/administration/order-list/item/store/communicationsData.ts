import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useCommunicationsDataStore = defineStore('order-communications-data', () => {
  const form = ref(initState());

  function setData(data: any) {
    form.value = initState(data);
  }

  return {
    form,

    setData,
  };
});

// TODO: возможно нужно удалить
// eslint-disable-next-line
function initState(_data?: any) {
  return {};
}
