<template>
  <div :class="b()">
    <OrderConfirmed v-if="orders.length" :orders="orders" />
    <UiSpinLoader v-if="!orders.length" :class="b('loader')" :size="80" />
  </div>
</template>

<script setup lang="ts">
import { navigateTo, useRequestURL } from 'nuxt/app';
import { useRoute } from 'vue-router';
import { onMounted } from 'vue';
import { getQueryValue, routerPath } from '@/router';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { OrderConfirmed } from '@/pages/thanks-for-order/components';
import { checkoutApi, ServerCheckoutOrder } from '@/entities/checkout';
import { useStyle } from '@/shared/lib/style';
import { useUserStore } from '@/entities/user';
import { seoConfig } from '@/shared/config';

const userStore = useUserStore();
const route = useRoute();
const orderCodes = getQueryValue('string', route.query.code).split(',');
const orders = ref<ServerCheckoutOrder[]>([]);
const pageUrl = useRequestURL();
if (!orderCodes.length) {
  navigateTo(routerPath.myOrders());
}

onMounted(() => {
  Promise.all(orderCodes.map((id) => checkoutApi.getOrder(id)))
    .then((values) => {
      values.forEach((orderData) => {
        if (orderData) orders.value.push(orderData);
      });
    })
    .finally(() => {
      if (!orders.value.length) {
        if (userStore.isAuthorized) {
          navigateTo(routerPath.myOrders());
        } else {
          navigateTo(routerPath.index());
        }
      }
    });
});

useSeoMeta(seoConfig.thanksForOrder(pageUrl));
const { b } = useStyle('order');
</script>

<style scoped lang="scss">
$block: order;

.#{$block} {
  &__loader {
    margin: 30px auto;
  }
}
</style>
