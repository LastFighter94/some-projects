<template>
  <div :class="b()">
    <UiContainer>
      <CartWidget />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { CartWidget } from '~/pages/cart/components/widget';
import { useStyle } from '~/shared/lib/style';
import { UiContainer } from '~/shared/ui/blocks/container';
import { useCartStore } from '~/entities/cart/store';
import { useFavoriteStore } from '~/entities/favorite/store';
import { useProductStore } from '~/entities/product/store';
import { useUserStore } from '~/entities/user/store';

const cartStore = useCartStore();
const favoriteStore = useFavoriteStore();
const productStore = useProductStore();
const userStore = useUserStore();
const firstProductId = ref<string>('');

onMounted(async () => {
  await userStore.waitInitializeUserData();
  await cartStore.fetchInitialState();

  if (cartStore?.state?.shippingGroups[0]?.items) {
    firstProductId.value = cartStore?.state?.shippingGroups[0]?.items[0].id;
  }

  if (
    !favoriteStore.favoriteItems.productIds.length &&
    !favoriteStore.favoriteItems.bundleIds.length
  ) {
    await favoriteStore.getFavoriteItems();
  }

  const { productIds } = favoriteStore.favoriteItems;

  if (productIds.length) {
    await favoriteStore.fetchFavoriteProductsData(productIds);
  }

  if (firstProductId.value) {
    await productStore.analogsByProductId(firstProductId.value);
  }
});

const { b } = useStyle('cart');
</script>

<style scoped lang="scss">
$block: 'cart';

.#{$block} {
  background-color: color(light-grey);
}
</style>
