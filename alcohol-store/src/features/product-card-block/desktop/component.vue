<template>
  <div :class="[b(), { 'product-card-two-desktop--with-border': withBorder }]">
    <div :class="b('left-side')">
      <div :class="b('alcohol-img')">
        <FormCheckbox
          v-if="localProduct.hasCheckbox"
          v-model:value="checked"
          :class="
            b('select-checkbox', {
              checked: checkedCard,
              'without-hover': localProduct.hasCheckbox,
            })
          "
        />
        <ProductImage
          :poster="localProduct.mainImage"
          :size="ProductImageSizes.XS"
          :class="b('image')"
        />
      </div>

      <span :class="b('article-text')">Арт. 000-224</span>
    </div>

    <div :class="b('right-side')">
      <div :class="b('right-side-top')">
        <div>
          <span
            :class="
              b('alcohol-name-text', { unavailable: !localProduct.available })
            "
            >{{ localProduct.name }}
          </span>
          <p :class="b('alcohol-city-text')">
            {{ localProduct.country }}
          </p>
          <p v-if="!localProduct.available" :class="b('over-text')">
            Закончился
          </p>
        </div>
        <div :class="b('icons-div')">
          <SvgIcon name="delete" @click="isDeleteModalOpened = true" />
          <SvgIcon
            :class="b('icon-heart', { 'is-active': isIconHeartActive })"
            name="heart"
            @click="onHeartIcon"
          />
        </div>
      </div>

      <div :class="b('right-side-bottom')">
        <!--еще не закончено, поставлено true только для того чтобы компонент виден-->
        <template v-if="true">
          <h2>от {{ localProduct.price.price }}₽</h2>
          <ButtonCount
            v-model="localProduct.quantity"
            :min="0"
            :max="10"
            :bg-color="ButtonCountBgColors.LightGray"
            @increase="onIncrease"
            @decrease="onDecrease"
          />
        </template>

        <div v-else :class="b('unavailable-desktop')">
          <UiButton
            type="button"
            :color="BtnColors.GhostLavender"
            :icon="'ring'"
            :class="b('ring-icon')"
          />

          <UiButton
            type="button"
            :name="'Выбрать похожий'"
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
import { computed, ref, watch } from 'vue';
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
import { OrderItemType } from '~/entities/checkout/model/server-model';

const cartStore = useCartStore();
const favoriteStore = useFavoriteStore();
const isDeleteModalOpened = ref<boolean>(false);

interface ProductCardProps {
  product: any;
  index: number;
  withBorder?: boolean;
}

const props = defineProps<ProductCardProps>();

const emit = defineEmits<{
  (e: 'update:product', value: ProductCardProps['product']): void;
}>();

const checked = computed<boolean>({
  get: () => props.product.checked ?? false,
  set: (val) => emit('update:product', { ...props.product, checked: val }),
});

const checkedCard = ref(false);
const count = ref<number>(1);
const localProduct = ref({ ...props.product });

const isIconHeartActive = computed<boolean>(() => {
  if (!localProduct.value?.url) return false;

  const productType = localProduct.value.url.includes('bundle')
    ? 'bundleIds'
    : 'productIds';

  return favoriteStore.favoriteItems[productType].includes(
    localProduct.value.url,
  );
});

async function onHeartIcon() {
  if (!localProduct.value?.url) return;

  await favoriteStore.toggleFavorite(localProduct.value.url);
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

function onIncrease() {
  cartStore.changeCount(
    '4750452d-ecad-4561-8f0b-f2c35818d234',
    1,
    OrderItemType.PRODUCT,
  );
}

function onDecrease() {
  cartStore.changeCount(
    '4750452d-ecad-4561-8f0b-f2c35818d234',
    -1,
    OrderItemType.PRODUCT,
  );
}

watch(
  () => props.product,
  (newVal) => {
    localProduct.value = { ...newVal };
  },
  { deep: true },
);

const { b } = useStyle('product-card-two-desktop');
</script>

<style scoped lang="scss">
$block: 'product-card-two-desktop';

.#{$block} {
  display: flex;
  gap: 4px;
  padding: 32px 0;

  &--with-border {
    border-bottom: 1px solid color(grey-line);
  }

  &__left-side {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__alcohol-img {
    height: 124px;
    width: 124px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  &__select-checkbox {
    position: absolute;
    left: 0;
    top: 0;
    z-index: 5;
    opacity: 0;
    transition: opacity 0.2s;
    pointer-events: none; // чтобы не мешал, если скрыт

    &--checked {
      opacity: 1;
    }

    &--without-hover {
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
    height: 110px;
    width: 110px;
  }

  &__right-side {
    display: flex;
    gap: 12px;
    flex-direction: column;
    justify-content: space-between;
    padding-bottom: 20px;
    width: 100%;
  }

  &__right-side-top {
    display: flex;
    justify-content: space-between;
    gap: 12px;

    > div {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
  }

  &__alcohol-name-text {
    overflow: hidden;
    color: color('text-pr');
    text-overflow: ellipsis;
    /* Desktop/SemiBold_16 */
    font-family: Manrope, serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */
    max-width: 600px;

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

    > h2 {
      color: color('text-pr');
      font-family: Manrope, serif;
      font-size: 24px;
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 28.8px */
    }
  }

  &__icons-div {
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: center;
  }

  &__icons-div {
    color: color('dark-grey');
  }

  &__unavailable-desktop {
    display: flex;
    gap: 8px;
  }

  &__ring-icon {
    color: color('amethyst-purple');
    width: 50px;
    gap: 0 !important;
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

  &__icon-heart {
    color: color(dark-grey);
    fill: color(white);

    &--is-active {
      color: color(amethyst-purple);
      fill: color(amethyst-purple);
    }
  }
}

:deep(.ui-button__icon) {
  svg {
    color: color(amethyst-purple);
  }
}
</style>
