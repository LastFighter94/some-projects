<template>
  <div :class="[b(), { 'product-card-two-mobile--with-border': withBorder }]">
    <div :class="b('left-side')">
      <div :class="b('alcohol-img')">
        <ProductImage
          :poster="product.mainImage"
          :size="ProductImageSizes.XS"
          :class="b('image')"
        />
      </div>

      <span :class="b('article-text')">Арт. 000-224</span>
    </div>

    <div :class="b('right-side')">
      <div :class="b('right-side-top')">
        <FormCheckbox
          :label="''"
          :value="checkedCard"
          :class="b('select-checkbox', { checked: checkedCard })"
          @update:value="(checked: boolean) => (checkedCard = checked)"
        />
        <span
          :class="b('alcohol-name-text', { unavailable: !product.available })"
        >
          {{ product.name }}
        </span>
        <p :class="b('alcohol-city-text')">
          {{ product.country }}
        </p>
        <h2 v-if="product.available">от {{ product.price.price }}₽</h2>
        <p v-if="!product.available" :class="b('over-text')">Закончился</p>
      </div>

      <div :class="b('right-side-bottom')">
        <div :class="b('icons-div')">
          <SvgIcon name="delete" @click="isDeleteModalOpened = true" />

          <SvgIcon
            :class="b('icon-heart', { 'is-active': isIconHeartActive })"
            name="heart"
            @click="onHeartIcon"
          />
        </div>

        <template v-if="product.available">
          <ButtonCount
            v-model="count"
            :min="0"
            :max="10"
            :bg-color="ButtonCountBgColors.LightGray"
          />
        </template>

        <div v-else :class="b('unavailable')">
          <UiButton
            type="button"
            :color="BtnColors.GhostLavender"
            :icon="'ring'"
            :class="b('ring-icon')"
          />

          <UiButton
            type="button"
            :name="'Похожий'"
            :color="BtnColors.GhostLavender"
          />
        </div>
      </div>
    </div>
  </div>

  <ModalDialog v-model:show="isDeleteModalOpened" max-width="460px">
    <template #content>
      <div :class="b('delete-modal')">
        <h1 :class="b('title')">Удаление товара</h1>
        <p :class="b('text')">
          Вы уверены, что хотите удалить этот товар из корзины?
        </p>
        <div :class="b('buttons-block')">
          <UiButton
            :class="b('button')"
            name="Удалить"
            :size="BtnSizes.Large"
            @click="onDelete"
          />
          <UiButton
            :class="b('button')"
            name="Отмена"
            :color="BtnColors.GhostLavender"
            :size="BtnSizes.Large"
            @click="isDeleteModalOpened = false"
          />
        </div>
      </div>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style.ts';
import { ButtonCount } from '~/shared/ui/ui-button/button-count';
import { ButtonCountBgColors } from '~/shared/ui/ui-button/button-count/model.ts';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { FormCheckbox } from '~/shared/ui/ui-form/checkbox';
import { ModalDialog } from '~/shared/ui/modal/dialog';

import {
  ProductImage,
  ProductImageSizes,
} from '~/features/product/card/shared/image';
import { useCartStore } from '~/entities/cart/store';
import { useFavoriteStore } from '~/entities/favorite/store';

const props = defineProps<{
  product: any;
  index: number;
  withBorder?: boolean | undefined;
}>();

const cartStore = useCartStore();
const favoriteStore = useFavoriteStore();
// const { isDesktop } = useDevice();
const checkedCard = ref<boolean>(false);
const count = ref<number>(1);
const isDeleteModalOpened = ref<boolean>(false);

const isIconHeartActive = computed<boolean>(() => {
  if (!props.product?.url) return false;

  const productType = props.product.url.includes('bundle')
    ? 'bundleIds'
    : 'productIds';

  return favoriteStore.favoriteItems[productType].includes(props.product.url);
});

async function onHeartIcon() {
  if (!props.product?.url) return;

  await favoriteStore.toggleFavorite(props.product.url);
}

async function onDelete() {
  const dataDecrease: any = {
    id: '4750452d-ecad-4561-8f0b-f2c35818d234',
    quantity: -count.value,
    type: 'PRODUCT',
  };

  await cartStore.updateProduct(dataDecrease);
  await cartStore.fetchInitialState();

  isDeleteModalOpened.value = false;
}

const { b } = useStyle('product-card-two-mobile');
</script>

<style scoped lang="scss">
$block: 'product-card-two-mobile';

.#{$block} {
  display: flex;
  gap: 4px;
  padding: 16px 0;

  &--with-border {
    border-bottom: 1px solid color(grey-line);
  }

  &__left-side {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__alcohol-img {
    height: 100px;
    width: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  &__select-checkbox {
    position: absolute;
    right: 0;
    z-index: 5;
    opacity: 0;
    transition: opacity 0.2s;
    pointer-events: none; // чтобы не мешал, если скрыт

    &--checked {
      opacity: 1;
    }
  }

  // Появление чекбокса при hover на карточку
  @include hover {
    .#{$block} {
      &__select-checkbox {
        opacity: 1;
        pointer-events: auto; // появляется и становится кликабельным
      }
    }
  }

  &__article-text {
    font-family: Manrope, serif;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 15.6px */
    color: color('text-sc-two');
  }

  &__image {
    height: 86px;
    width: 86px;
  }

  &__right-side {
    display: flex;
    gap: 12px;
    flex-direction: column;
    justify-content: space-between;
    padding-bottom: 20px;
  }

  &__right-side-top {
    display: flex;
    flex-direction: column;
    gap: 4px;
    position: relative;

    > div {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    > h2 {
      color: color('text-pr');
      font-family: Manrope, serif;
      font-size: 16px;
      font-style: normal;
      font-weight: 600;
      line-height: 120%; /* 19.2px */
      margin-top: 4px;
    }
  }

  &__alcohol-name-text {
    overflow: hidden;
    color: color('text-pr');
    text-overflow: ellipsis;
    /* Desktop/SemiBold_16 */
    font-family: Manrope, serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 130%; /* 18.2px */
    max-width: 600px;
    width: 95%;

    &--unavailable {
      color: color('dark-grey');
    }
  }

  &__alcohol-city-text,
  &__over-text {
    /* Desktop/Medium_14 */
    font-family: Manrope, serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
  }

  &__alcohol-city-text {
    color: color('dark-grey');
  }

  &__over-text {
    color: color('red-error');
  }

  &__right-side-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__icons-div {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  &__icons-div {
    color: color('dark-grey');
  }

  &__unavailable {
    display: flex;
    gap: 8px;
  }

  &__ring-icon {
    color: color('amethyst-purple');
    width: 40px;
    gap: 0 !important;
  }

  &__icon-heart {
    color: color(dark-grey);
    fill: color(white);

    &--is-active {
      color: color(amethyst-purple);
      fill: color(amethyst-purple);
    }
  }

  &__buttons-block {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-top: 16px;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__button {
    max-width: 161px !important;

    @include small-desktop {
      max-width: 200px !important;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
      font-weight: 700;
    }
  }

  &__text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    margin-top: 8px;

    @include small-desktop {
      font-size: 16px;
      margin-top: 12px;
    }
  }
}

:deep(.ui-button__icon) {
  svg {
    color: color(amethyst-purple);
  }
}
</style>
