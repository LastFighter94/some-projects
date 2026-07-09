<template>
  <UiContainer>
    <div :class="b()">
      <div :class="b('section')">
        <ProfileSidebar :class="{ 'not-main-page': !isMainProfilePage }" />
        <ProfileWidget v-if="isMainProfilePage" />
      </div>
      <NuxtPage />
    </div>
    <ProductsBlock
      v-if="products.length > 0"
      :id="1"
      :name="'Вам может понравиться'"
      :products="products"
    />
  </UiContainer>
</template>

<script lang="ts" setup>
import { useRoute } from 'vue-router';
import { computed, watch } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { UiContainer } from '~/shared/ui/blocks/container';
import { ProfileWidget } from '~/pages/profile/components/widget';
import { ProfileSidebar } from '~/pages/profile/components/sidebar';
import { ProductsBlock } from '~/features/products-block';
import { useProductStore } from '~/entities/product/store';
import { useFavoriteStore } from '~/entities/favorite/store';
import { routerName } from '~/router/model.ts';
// import { userApi } from '~/entities/user';

const productStore = useProductStore();
const favoriteStore = useFavoriteStore();

const products = computed(() => productStore.getRecentlyProductsData);

async function fetchFavoriteProducts() {
  const favoriteProductUrls = favoriteStore.favoriteItems.productIds;

  if (favoriteProductUrls.length > 0) {
    await productStore.getRecentlyProductsByUrls(favoriteProductUrls);
  } else {
    productStore.clearRecentlyProducts();
  }
}

const route = useRoute();

const isMainProfilePage = computed(
  () => route.path === routerName.PROFILE_MAIN_PAGE,
);

// const response = await userApi.getUser();

// console.log(response, 1000);

// const { t } = useI18n();
watch(
  () => favoriteStore.favoriteItems.productIds,
  async (newProductIds) => {
    if (newProductIds.length > 0) {
      await fetchFavoriteProducts();
    } else {
      productStore.clearRecentlyProducts();
    }
  },
  { deep: true },
);

const { b } = useStyle('profile');
</script>

<style scoped lang="scss">
$block: 'profile';

.#{$block} {
  @include small-desktop {
    display: flex;
    gap: 40px;
  }

  &__section {
    @include small-desktop {
      display: flex;
      gap: 40px;
    }
  }

  &__breadcrumbs {
    display: none;

    @include small-desktop {
      display: flex;
      margin: 34px 0 24px 0;
    }
  }

  &__body {
    @include small-desktop {
      display: flex;
      gap: 40px;
    }
  }

  .not-main-page {
    display: none;

    @include small-desktop {
      display: block;
    }
  }
}
</style>
