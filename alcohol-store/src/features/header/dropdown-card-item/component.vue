<template>
  <div :class="b()">
    <div :class="b('image-wrapper')">
      <ProductImage
        :poster="imageUrl"
        :size="ProductImageSizes.XS"
        :class="b('image')"
      />
    </div>
    <div :class="b('info-block')">
      <p :class="b('country')">{{ country }}</p>
      <p :class="b('name')">
        {{ name }}
      </p>
      <p :class="b('price')">от {{ price }} ₽</p>
    </div>
    <div :class="b('actions')">
      <SvgIcon
        :class="b('icon-heart', { 'is-active': isIconHeartActive })"
        name="heart"
        width="24"
        height="24"
        @click="onHeartIcon"
      />
      <SvgIcon
        v-if="deleteIcon"
        :class="b('delete-icon')"
        name="delete"
        @click="onDelete"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';
import { useFavoriteStore } from '~/entities/favorite/store';
import type { FileDto } from '~/entities/product/model/file';
import {
  ProductImage,
  ProductImageSizes,
} from '~/features/product/card/shared/image';

const props = withDefaults(
  defineProps<{
    imageUrl: FileDto | null;
    country: string;
    name: string;
    price: string;
    productUrl: string;
    deleteIcon?: boolean;
  }>(),
  {
    deleteIcon: false,
  },
);

const emits = defineEmits(['delete']);

const favoriteStore = useFavoriteStore();

const isIconHeartActive = computed<boolean>(() => {
  if (!props.productUrl) return false;

  const productType = props.productUrl.includes('bundle')
    ? 'bundleIds'
    : 'productIds';

  return favoriteStore.favoriteItems[productType].includes(props.productUrl);
});

async function onHeartIcon() {
  if (!props.productUrl) return;

  await favoriteStore.toggleFavorite(props.productUrl);
}

function onDelete() {
  emits('delete');
}

const { b } = useStyle('header-dropdown-card-item');
</script>

<style scoped lang="scss">
$block: 'header-dropdown-card-item';

.#{$block} {
  display: flex;
  gap: 6px;
  padding: 12px 0;

  @include hover {
    .#{$block}__delete-icon {
      display: block;
    }
  }

  &__image-wrapper {
    min-width: 100px;
    height: 100px;
    padding: 10px;
  }

  &__image {
    width: 100%;
    height: 100%;
  }

  &__info-block {
    min-width: 224px;
  }

  &__country {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    align-self: stretch;
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    color: color(dark-grey);
  }

  &__name {
    margin-top: 6px;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    align-self: stretch;
    overflow: hidden;
    color: color(dark-violet);
    text-overflow: ellipsis;
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
  }

  &__price {
    margin-top: 20px;
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 700;
    line-height: 140%;
  }

  &__actions {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  &__icon-heart {
    cursor: pointer;
    fill: color(white);
    color: color(dark-grey);
    transition:
      fill 0.2s ease,
      color 0.2s ease;

    &--is-active {
      fill: color(amethyst-purple);
      color: color(amethyst-purple);
    }
  }

  &__delete-icon {
    display: none;
    cursor: pointer;
  }
}
</style>
