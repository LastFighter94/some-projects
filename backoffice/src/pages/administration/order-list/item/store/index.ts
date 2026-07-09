import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { useBasicDataStore } from './basicData';
// import { useCommunicationsDataStore } from './communicationsData';
import { useCompositionDataStore } from './compositionData';
// import { usePaymentDataStore } from './paymentData';
import api from '@/api';
import { OrderAdminDto, OrderResponseAllowedActionsEnum } from '@/api/generated/oms';
import { formatCurrency } from '@/helpers/currency.ts';

export const useOrderItemStore = defineStore('order-item', () => {
  const basicDataStore = useBasicDataStore();
  // const communicationsDataStore = useCommunicationsDataStore();
  const compositionDataStore = useCompositionDataStore();
  // const paymentDataStore = usePaymentDataStore();

  const isLoading = ref(false);
  const order = ref<OrderAdminDto>();
  const allowedActions = ref(new Set<OrderResponseAllowedActionsEnum>([]));

  const totalPrice = computed(() => {
    const total = order.value?.details?.find((item) => item.actual)?.total;

    return formatCurrency(total as number);
  });

  async function loadOrder(id: number) {
    try {
      isLoading.value = true;

      const { data } = await api.administration.orderSearch.findById(id);

      await basicDataStore.fetchUserAdminData(data.data?.createdByAdminId);

      order.value = data.data;
      allowedActions.value = new Set(data.allowedActions);

      basicDataStore.setData({
        deliveryDetails: order.value?.deliveryDetails,
        pickupDetails: order.value?.pickupDetails,
        paymentInfo: order.value?.paymentInfo,
        status: order.value?.status,
        customer: order.value?.customer,
      });

      compositionDataStore.setData({
        details: order.value?.details,
      });
    } catch (error) {
      // eslint-disable-next-line
      console.log(error);
    } finally {
      isLoading.value = false;
    }
  }

  return {
    order,
    isLoading,
    totalPrice,
    allowedActions,

    loadOrder,
  };
});
