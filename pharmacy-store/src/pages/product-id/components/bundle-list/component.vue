<template>
  <div :class="b(true)">
    <div :class="b('first-line')">
      <div :class="b('code')">
        <span :class="b('code-title')">Артикул: </span>
        <span :class="b('code-value')">{{ productArticle }}</span>
      </div>
    </div>

    <h3 :class="b('bundle-title')">
      {{ $t('product.bundle') }}
    </h3>

    <div
      v-for="{ product, count } in bundle"
      :key="product.id"
      :class="b('bundle')"
    >
      <NuxtLink
        :to="routerPath.productId(product.url as string)"
        :class="b('bundle-product-data')"
      >
        <MediaImage
          :file="product.gallery[0]"
          :class="b('bundle-product-image')"
        />
        <div :class="b('bundle-product-name')">
          {{ product.title }}
        </div>
      </NuxtLink>
      <div :class="b('bundle-product-count')">{{ count }} шт.</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { BundleProductsDto } from '@/entities/product';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import { MediaImage } from '@/features/media/image';

defineProps({
  bundle: {
    type: Array as PropType<BundleProductsDto[]>,
    default: () => [],
  },
  productArticle: {
    type: String,
    default: '',
  },
});

const { b } = useStyle('product-bundle-list');
</script>

<style scoped lang="scss">
.product-bundle-list {
  margin-bottom: 16px;
  border-bottom: 1px solid color(grey-whisper);
  padding-bottom: 16px;

  &__bundle {
    padding: 8px;
    background-color: color(alabaster);
    border: 1px solid color(grey-concrete);
    border-radius: 4px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    margin-left: 16px;
    margin-right: 16px;

    @include tablet {
      margin-left: 0;
      margin-right: 0;
    }

    &:not(:last-child) {
      margin-bottom: 4px;
    }
  }

  &__bundle-title {
    margin-top: 24px;
    margin-bottom: 16px;
    margin-left: 16px;
    font-size: 16px;

    @include small-desktop {
      margin-top: 0;
      margin-left: 0;
    }
  }

  &__bundle-product-data {
    display: flex;
    align-items: center;
    gap: 16px;
    text-decoration: none;
    color: color(black-dark);

    @include hover {
      color: color(secondary);
    }
  }

  &__bundle-product-name {
    color: #333;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  &__bundle-product-image {
    width: 54px;
    height: 54px;
    flex-shrink: 0;
  }

  &__bundle-product-count {
    padding: 0 8px;
    font-size: 14px;
    color: #666;
    flex-shrink: 0;
  }

  &__code {
    font-size: 14px;
  }

  &__code-value {
    font-weight: 500;
  }

  &__first-line {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    margin-bottom: 0;

    @include small-desktop {
      padding: 0;
      margin-bottom: 16px;
    }
  }
}
</style>
