import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import {
  OrderAdminDto, OrderAdminDtoReceivingMethodEnum, OrderAdminDtoReceivingTypeEnum,
} from '@/api/generated/oms';
import { mapByKeys } from '@/helpers/object.ts';
import { methodOptions, typeOptions } from '@/pages/administration/order-settings/model';
import { useOrderItemStore } from './index';
import api from '@/api';
import { UserDto } from '@/api/generated/auth';

export const useBasicDataStore = defineStore('order-basic-data', () => {
  const orderItem = useOrderItemStore();

  const data = ref(initState());

  const orderCreatedUserAdmin = ref<UserDto | undefined>(undefined);

  const fullName = computed(() => {
    return `${data.value.customer?.firstName ?? ''} ${data.value.customer?.middleName ?? ''} ${data.value.customer?.lastName ?? ''}`.trim();
  });

  const receivingMethod = computed(() => {
    return methodOptions[orderItem.order?.receivingMethod as OrderAdminDtoReceivingMethodEnum]?.label;
  });

  const receivingType = computed(() => {
    return typeOptions[orderItem.order?.receivingType as OrderAdminDtoReceivingTypeEnum]?.label;
  });

  // const deliveryService = computed(() => {
  //   return deliveryServiceOptions[data.value.deliveryDetails?.carrier as FiltersDeliveryServiceEnum]?.label;
  // });

  function setData(order: Partial<OrderAdminDto>) {
    data.value = initState(order);
  }

  async function fetchUserAdminData(id: number | undefined) {
    if (!id) {
      return;
    }

    const { data } = await api.auth.user.getById(id);

    orderCreatedUserAdmin.value = data;
  }

  return {
    data,

    fullName,
    receivingMethod,
    receivingType,
    orderCreatedUserAdmin,
    // deliveryService,

    setData,
    fetchUserAdminData,
  };
});

function initState(data: Partial<OrderAdminDto> = {}): Partial<OrderAdminDto> {
  const source = {
    deliveryDetails: {},
    pickupDetails: {},
    paymentInfo: {},
    status: {},
    customer: {},
  };

  return mapByKeys(source, data);
}
