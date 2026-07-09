import { defineStore } from 'pinia';
import { ref } from 'vue';

export const usePaymentDataStore = defineStore('order-payment-data', () => {
  const form = ref(initState());

  function setData(data: any) {
    form.value = initState(data);
  }

  return {
    form,

    setData,
  };
});

// TODO: обработать логирование ошибки
// eslint-disable-next-line
function initState(_data?: any) {
  return {};
}
