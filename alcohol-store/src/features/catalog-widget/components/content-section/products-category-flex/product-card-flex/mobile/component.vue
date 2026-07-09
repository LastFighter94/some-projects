<template>
  <div :class="b(true)">
    <div :class="b('image')">
      <div
        :class="b('image-wrapper')"
        @mouseenter="showOverlay = true"
        @mouseleave="showOverlay = false"
      >
        <transition name="fade">
          <div
            v-if="showOverlay"
            :class="b('image-overlay')"
            @click="onOverlayClick"
          >
            <SvgIcon name="expand" />
          </div>
        </transition>

        <transition name="fade" mode="out-in">
          <!--          оставляем - так как set Active логика в компоненте ниже отсутствует-->
          <!--          <img-->
          <!--            :key="currentImage"-->
          <!--            :src="currentImage"-->
          <!--            alt="product image"-->
          <!--            :class="b('image-product')"-->
          <!--          />-->
          <ProductImage
            :class="b('image-product')"
            :poster="product?.mainImage"
            :size="ProductImageSizes.XS"
            @click="openProduct"
          />
        </transition>
      </div>
      <p v-if="props.product?.extId" :class="b('article')">
        Арт. {{ props.product.extId }}
      </p>
      <div v-if="line" :class="b('lines-container')">
        <div
          v-for="(lne, idx) in lines"
          :key="lne"
          :class="[
            b('line'),
            {
              [b('line', { active: true })]: activeIndex === idx,
              [b('line', { hovered: true })]: hoveredIndex === idx,
            },
          ]"
          @mouseenter="hoveredIndex = idx"
          @mouseleave="hoveredIndex = null"
          @click="() => setActive(idx)"
        />
      </div>
    </div>

    <div :class="b('info')">
      <div
        v-if="props.product?.labels && props.product.labels.length > 0"
        :class="b('rating')"
      >
        <SvgIcon name="star20" :width="'16px'" :height="'16px'" />
        &nbsp;&nbsp;{{ props.product.labels[0].name }}
      </div>
      <!--          <div :class="b('vivino-score')">VIVINO 4.2</div>-->
      <!--          <div v-if="props.product?.takeBox" :class="b('take-box')">-->
      <!--            Возьмите коробку-->
      <!--          </div>-->

      <p :class="b('city')">{{ props.product?.city }}</p>
      <h3 :class="b('name')" @click="openProduct">{{ props.product.name }}</h3>
      <!--      <div-->
      <!--        v-if="props.product?.capacity || props.product?.yearsAvailable"-->
      <!--        :class="b('capacity-years')"-->
      <!--      >-->
      <!--        <div>-->
      <!--          <span v-for="(capacity, ind) in props.product?.capacity" :key="ind">-->
      <!--            {{ capacity }}-->
      <!--          </span>-->
      <!--        </div>-->

      <!--        <div>-->
      <!--          <span v-for="(year, ind) in props.product?.yearsAvailable" :key="ind">-->
      <!--            {{ year }}-->
      <!--          </span>-->
      <!--        </div>-->
      <!--      </div>-->

      <div :class="b('sub-info')">
        <p
          v-if="
            getAttribute('country') ||
            props.product.additionalProperties?.country
          "
        >
          <span :class="b('sub-info-key')">Страна и регион:</span>
          <span :class="b('sub-info-value')">{{
            getAttribute('country') ||
            props.product.additionalProperties?.country
          }}</span>
        </p>

        <p>
          <span :class="b('sub-info-key')">Цвет и сахар:</span>
          <span :class="b('sub-info-value')">белое, полусухое</span>
        </p>

        <p>
          <span :class="b('sub-info-key')">Виноград:</span>
          <span :class="b('sub-info-value')">рислинг</span>
        </p>

        <p>
          <span :class="b('sub-info-key')">Крепость:</span>
          <span :class="b('sub-info-value')">12%</span>
        </p>

        <p>
          <span :class="b('sub-info-key')">Бренд:</span>
          <span :class="b('sub-info-value')">Инкерман</span>
        </p>

        <p>
          <span :class="b('sub-info-key')">Вкус и аромат:</span>
          <span :class="b('sub-info-value')">фруктовое, легкое</span>
        </p>
      </div>

      <div :class="b('price-div')">
        <template v-if="Object.keys(props.product).length">
          <div
            :class="
              b('availability-height-wrapper', {
                'recommended-wrapper': recommendedBlock,
              })
            "
          >
            <div :class="b('availability')">
              <p
                v-if="
                  props.product?.pickupStoresCount &&
                  props.product.pickupStoresCount > 0
                "
                :class="b('availability-store')"
              >
                В наличии
                <span :class="b('availability-store--count')">
                  в {{ props.product.pickupStoresCount }} магазинах
                </span>
              </p>
              <p
                v-if="
                  props.product?.shipToStoresCount &&
                  props.product.shipToStoresCount > 0
                "
                :class="b('availability-order')"
              >
                {{ recommendedBlock ? 'С 25.11' : 'Под заказ с 25.11' }}
                <span :class="b('availability-store--count')">
                  в {{ props.product.shipToStoresCount }} магазинах
                </span>
              </p>
            </div>
          </div>

          <div :class="b('price-div-top')">
            <h2 :class="b('price')">
              <template v-if="props.product.hasDiscount">
                <span :class="b('price-newPrice')">
                  от {{ props.product.prices?.[0]?.price || 0 }} ₽
                </span>
                <span v-if="props.product.price" :class="b('price-oldPrice')">
                  от {{ props.product.price.price }} ₽
                </span>
              </template>

              <template
                v-else-if="
                  props.product.prices && props.product.prices.length > 0
                "
              >
                от {{ props.product.prices[0].price }} ₽
              </template>
              <template v-else-if="props.product.price">
                от {{ props.product.price.price }} ₽
              </template>
            </h2>
          </div>

          <UiButton
            v-if="recommendedBlock"
            :size="BtnSizes.Expends"
            name="В корзину"
            @click="handleAddToCart"
          />

          <div :class="b('basket-and-favourite-div')">
            <UiButton
              v-if="!showProductCounter"
              type="button"
              :size="BtnSizes.Expends"
              name="В корзину'"
              :class="b('custom-btn')"
              @click="handleAddToCart"
            />

            <ButtonCount
              v-if="showProductCounter"
              v-model="count"
              :min="0"
              :max="10"
              :class="b('custom-btn')"
              @increase="onIncrease"
              @decrease="onDecrease"
            />

            <SvgIcon
              v-if="iconRing"
              :class="b('icon-ring')"
              name="ring"
              :width="'18px'"
              :height="'18px'"
              style="flex: 7"
            />
            <SvgIcon
              :class="[
                b('icon'),
                { [b('icon', { active: true })]: isInFavorites },
              ]"
              name="heart"
              :width="'18px'"
              :height="'18px'"
              style="flex: 7"
              @click="onFavorite"
            />
          </div>
        </template>

        <div v-else :class="b('unavailable')">
          <h2>Нет в наличии</h2>

          <UiButton
            type="button"
            :size="BtnSizes.Expends"
            :name="'Похожие'"
            :color="BtnColors.GhostLavender"
            @click="onSimilar"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { navigateTo } from 'nuxt/app';
import { SvgIcon } from '~/shared/ui/svg';
import { ButtonCount } from '~/shared/ui/ui-button/button-count';
import testalcoimgOne from '~/assets/images/testalcoimg1.png';
import testalcoimgTwo from '~/assets/images/testalcoimg2.png';
import { useStyle } from '~/shared/lib/style.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import type { ProductFromList } from '~/entities/product/model/server-model.ts';
import {
  ProductImage,
  ProductImageSizes,
} from '~/features/product/card/shared/image';
import { useFavoriteStore } from '~/entities/favorite/store.ts';
import { OrderItemType } from '~/entities/checkout/model/server-model.ts';
import { useCartStore } from '~/entities/cart/store.ts';
import { routerName } from '~/router';

const props = withDefaults(
  defineProps<{
    product: ProductFromList;
    index: number;
    iconRing?: boolean;
  }>(),
  { iconRing: false },
);

const cartStore = useCartStore();
const favoriteStore = useFavoriteStore();

const recommendedBlock = false;
const line = false;

const lines = [0, 1, 2, 3];
const activeIndex = ref(0);

// product counter
const count = computed(() => {
  const item = cartStore.getItemById(props.product.id.toString());
  return item?.quantity || 0;
});

const showProductCounter = computed(() => {
  return count.value > 0;
});

const hoveredIndex = ref<number | null>(null);

const currentImage = ref(
  props.index % 2 === 0 ? testalcoimgOne : testalcoimgTwo,
);

const isInFavorites = computed(() => {
  return favoriteStore.favoriteItems.productIds.includes(props.product?.url);
});

function onIncrease() {
  cartStore.changeCount(props.product.id.toString(), 1, OrderItemType.PRODUCT);
}

function onDecrease() {
  cartStore.changeCount(props.product.id.toString(), -1, OrderItemType.PRODUCT);
}

function handleAddToCart() {
  cartStore.changeCount(props.product.id.toString(), 1, OrderItemType.PRODUCT);
}

const emits = defineEmits(['similar', 'favorite']);

function onSimilar() {
  emits('similar');
}

function onFavorite() {
  if (props.product?.url) {
    favoriteStore.toggleFavorite(props.product.url);
  }
  emits('favorite');
}

function setActive(idx: number) {
  activeIndex.value = idx;

  // Пример toggle при клике (для наглядности смены картинки)
  currentImage.value =
    currentImage.value === testalcoimgOne ? testalcoimgTwo : testalcoimgOne;
}

const showOverlay = ref(false);

function onOverlayClick() {
  // eslint-disable-next-line no-console
  console.log('Overlay clicked!');
}

function getAttribute(code: string): string | undefined {
  if (!props.product?.attributes) return undefined;
  const attr = props.product.attributes.find((a) => a.code === code);
  return attr?.value;
}

function openProduct() {
  if (!props.product?.url) {
    return;
  }
  navigateTo({
    name: routerName.PRODUCT_ID,
    params: { id: props.product.url },
  });
}

const { b } = useStyle('products-card-flex-mobile');
</script>

<style scoped lang="scss">
$block: 'products-card-flex-mobile';

/* Блок products-card-flex-mobile */
.#{$block} {
  border-radius: 16px;
  padding: 10px 10px 10px 0;
  overflow: hidden;
  display: flex;
  flex-direction: row;
  background: color('white');
  transition: box-shadow 0.2s ease-in-out;
  width: 100%;
  min-width: unset;
  height: 100%;

  &:hover {
    box-shadow: 0 4px 13px 2px rgba(62, 0, 137, 0.11);
  }

  /* Элементы блока - изображение и его части */
  &__image {
    max-width: 100px;
    &-product {
      cursor: pointer;
      height: 110px;
      display: block;
    }

    &-wrapper {
      position: relative;
      width: 100%;
      display: flex;
      justify-content: center;
    }

    /* Квадрат-перекрытие в нижнем правом углу */
    &-overlay {
      position: absolute;
      right: 8px; // небольшой отступ от края
      bottom: -20px;
      border-radius: 32px;
      background: color('ghost-lavender');
      cursor: pointer;
      z-index: 20;
      display: inline-flex;
      height: 44px;
      width: 44px;
      padding: 11px 12px;
      justify-content: center;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;

      /* Для наглядности можно добавить эффект при наведении */
      //transition: background-color 0.3s ease;
      //&:hover {
      //  background-color: rgba(62, 0, 137, 1);
      //}
    }
  }

  /* Элементы рейтинга */
  &__rating,
  &__vivino-score,
  &__take-box {
    display: flex;
    align-items: center;
    background-color: color('soft-grey');
    padding: 3px 6px;
    border-radius: 4px;
    font-size: 12px;
    width: max-content;
    justify-content: start;
  }

  &__icon {
    cursor: pointer;
    width: 16px;
    height: 16px;
    padding-bottom: 20px;
    fill: color(white);
    color: color(dark-grey);

    &--active {
      fill: color(amethyst-purple);
      color: color(amethyst-purple);
    }
  }

  &__icon-ring {
    cursor: pointer;
    width: 16px;
    height: 16px;
  }

  /* Элементы блока info */
  &__info {
    padding-left: 4px;
    min-width: 0;
    flex: 1 1 0;
  }

  &__sub-info {
    display: flex;
    flex-direction: column;

    &-key,
    &-value {
      font-size: 12px;
      font-style: normal;
      font-weight: 500;
      line-height: 130%; /* 18.2px */
    }

    &-key {
      color: color('dark-grey');
    }

    &-value {
      color: color('text-pr');
    }
  }

  &__article,
  &__city {
    margin: 4px 0;
    font-size: 12px;
    color: color('dark-grey');
  }

  &__article,
  &__city {
    margin-top: 8px;
  }

  &__article {
    padding-left: 5px;
  }

  &__unavailable h2 {
    margin-bottom: 0;
    font-size: 20px;
    //height: 210px;
    display: flex;
    align-items: end;
    padding-bottom: 10px;
  }

  &__unavailable > button {
    background-color: color('ghost-lavender');
    color: color('amethyst-purple');
  }

  &__name {
    cursor: pointer;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    align-self: stretch;
    color: color('070607');
    overflow: hidden;
    /* Desktop/SemiBold_16 */
    font-family: Manrope, serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */
    margin-bottom: 8px;
  }

  &__capacity-years {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 20px;

    > div {
      display: flex;
      flex-direction: row;
      gap: 2px;
      flex-wrap: wrap;

      > span {
        display: flex;
        padding: 6px 8px;
        justify-content: center;
        align-items: center;
        gap: 10px;
        color: color('shadow-plum');
        font-size: 12px;
        font-style: normal;
        font-weight: 600;
        line-height: 130%; /* 15.6px */
        background-color: color('white-tab');
        border-radius: 50px;
      }

      > span:first-child {
        background-color: color('soft-amethyst');
        color: color('white');
      }
    }
  }

  &__availability-height-wrapper {
    flex-direction: column;
    align-items: unset;
    justify-content: end;
    display: flex;
    margin-top: 12px;

    &--recommended-wrapper {
      height: unset;
    }
  }

  &__availability {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    align-self: stretch;
    font-family: Manrope, serif;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
    color: color('dark-grey');
    margin-bottom: 14px;

    &-store {
      &--count {
        color: color('amethyst-purple');
        font-weight: 600;
      }
    }
  }

  &__price-div {
    min-width: 250px;
  }

  &__price-div-top {
    display: flex;
    justify-content: space-between;
    margin-bottom: 12px;
  }

  &__price {
    display: flex;
    align-items: baseline;
    gap: 12px;
    font-family: Manrope, serif;
    font-size: 18px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */
    color: color('text-pr');

    &-newPrice {
      color: color('red-error');
    }

    &-oldPrice {
      font-family: Manrope, serif;
      font-size: 12px;
      font-style: normal;
      font-weight: 500;
      line-height: 130%; /* 18.2px */
      color: color('dark-grey');
      text-decoration: line-through;
    }
  }

  &__basket-and-favourite-div {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }

  &__custom-btn {
    flex: 30;

    @include small-tablet {
      flex: 100;
    }
  }

  /* Контейнер с линиями (индикаторами) */
  &__lines-container {
    display: flex;
    gap: 8px;
    width: 100%;
    margin: 8px 0;
  }

  /* Линии */
  &__line {
    flex-grow: 1;
    height: 4px;
    background-color: color('white-tab');
    cursor: pointer;
    border-radius: 2px;
    transition: background-color 0.3s;

    &--active,
    &--hovered {
      background-color: color(
        'amethyst-purple'
      ); /* цвет активного/hover состояния */
    }
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}
</style>
