<template>
  <UiContainer>
    <FavoritesWidget
      v-if="hasFavoriteProducts"
      :id="2"
      :products="favoriteStore.getFavoriteItemsData"
    />
    <EmptyPage
      v-else
      variant="primary"
      title="В избранном нет товаров"
      text="Перейдите в каталог, чтобы выбрать товар и добавить в список"
    />
    <ProductsBlock
      v-if="
        hasFavoriteProducts &&
        productStore.getRecommendedProductsData?.recommended.length
      "
      :id="1"
      :name="'Вам может понравиться'"
      :products="productStore.getRecommendedProductsData?.recommended || []"
    />
    <NuxtPage />
  </UiContainer>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { FavoritesWidget } from '~/pages/favorites/components/widget';
import { UiContainer } from '~/shared/ui/blocks/container';
import { ProductsBlock } from '~/features//products-block';
import { useProductStore } from '~/entities/product/store';
import { useFavoriteStore } from '~/entities/favorite/store';
import { EmptyPage } from '~/features/empty-page';

const productStore = useProductStore();
const favoriteStore = useFavoriteStore();

const isLoading = ref(true);

const hasFavoriteProducts = computed(() => {
  return favoriteStore.getFavoriteItemsData.length > 0;
});

async function fetchRecommendedProducts() {
  const favoriteProducts = favoriteStore.getFavoriteItemsData;

  if (favoriteProducts.length > 0) {
    const firstProductId = favoriteProducts[0].id;
    await productStore.analogsByProductId(firstProductId.toString());
  }
}

await useAsyncData('getFavoritesInfo', async () => {
  try {
    isLoading.value = true;
    await favoriteStore.getFavoriteItems();
    const { productIds } = favoriteStore.favoriteItems;
    if (productIds.length) {
      await favoriteStore.fetchFavoriteProductsData(productIds);
    }
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }
  await fetchRecommendedProducts();
});

// const { b } = useStyle('favorites');
</script>

<style scoped lang="scss">
$block: 'favorites';

.#{$block} {
}
</style>
