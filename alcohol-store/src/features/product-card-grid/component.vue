<template>
  <div :class="b(true)">
    <div :class="b('image')">
      <div :class="b('image-top')">
        <div :class="b('image-top-left')" style="gap: 5px">
          <div :class="b('rating')">
            <SvgIcon
              name="star20"
              :width="isDesktop ? '24px' : '16px'"
              :height="isDesktop ? '24px' : '16px'"
            />
            &nbsp;&nbsp;4,8
          </div>
          <div :class="b('vivino-score')">VIVINO 4.2</div>
          <div v-if="props.product?.takeBox" :class="b('take-box')">
            Возьмите коробку
          </div>
        </div>
        <div>
          <SvgIcon
            v-if="iconRing && !active"
            :class="b('icon-ring', { 'is-active': active })"
            name="ring"
            :width="isDesktop ? '24px' : '16px'"
            :height="isDesktop ? '24px' : '16px'"
            @click="toggleActive"
          />
          <SvgIcon
            v-else-if="iconRing && active"
            :class="b('icon-ring', { 'is-active': active })"
            name="ringPurple"
            :width="isDesktop ? '24px' : '16px'"
            :height="isDesktop ? '24px' : '16px'"
            @click="toggleActive"
          />
          <SvgIcon
            :class="b('icon-heart', { 'is-active': isInFavorites })"
            name="heart"
            :width="isDesktop ? '24px' : '16px'"
            :height="isDesktop ? '24px' : '16px'"
            @click="toggleFavorite"
          />
        </div>
      </div>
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
          <ProductImage
            :class="b('image-product')"
            :poster="product?.mainImage"
            :size="ProductImageSizes.S"
            @click="openProduct"
          />
        </transition>
      </div>
    </div>

    <div :class="b('info')">
      <p :class="b('article')" @click="copyArticle">
        Арт. {{ product.extId }}
        <ClientOnly>
          <UiAlert v-show="showAlert" :class="b('alert')" text="Скопировано" />
        </ClientOnly>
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

      <p :class="b('city')">
        {{ product?.additionalProperties?.country ?? '-' }}
      </p>
      <h3 :class="b('name')" @click="openProduct">{{ product.name }}</h3>
    </div>

    <div style="margin-top: auto">
      <template v-if="product.prices">
        <div
          :class="
            b('availability-height-wrapper', {
              'recommended-wrapper': recommendedBlock,
            })
          "
        >
          <div
            v-if="props.product?.capacity || props.product?.yearsAvailable"
            :class="b('capacity-years')"
          >
            <div>
              <span
                v-for="(capacity, ind) in props.product?.capacity"
                :key="ind"
              >
                {{ capacity }}
              </span>
            </div>

            <div>
              <span
                v-for="(year, ind) in props.product?.yearsAvailable"
                :key="ind"
              >
                {{ year }}
              </span>
            </div>
          </div>

          <div :class="b('availability')">
            <p :class="b('availability-store')">
              В наличии
              <span :class="b('availability-store--count')">
                 в {{ props.product.pickupStoresCount }} магазинах
              </span>
            </p>
            <p :class="b('availability-order')">
              {{ recommendedBlock ? 'С 25.11' : 'Под заказ с 25.11' }}
              <span :class="b('availability-store--count')">
                в {{ props.product.shipToStoresCount }} магазинах
              </span>
            </p>
          </div>

          <h2 :class="b('price')">
            <template v-if="product?.hasDiscount">
              <span :class="b('price-newPrice')">От 2924 р</span>
              <span :class="b('price-oldPrice')">От 4580 р</span>
            </template>

            <template v-else>От {{ product?.prices[0]?.price }} р</template>
          </h2>
        </div>

        <UiButton
          v-if="recommendedBlock"
          :size="BtnSizes.Expends"
          name="В корзину"
          @click="handleAddToCart"
        />

        <UiButton
          v-else-if="!showProductCounter"
          type="button"
          :size="BtnSizes.Expends"
          :name="addToCartDesktopText"
          @click="handleAddToCart"
        />

        <ButtonCount
          v-if="showProductCounter"
          v-model="count"
          :min="0"
          :max="10"
          @increase="onIncrease"
          @decrease="onDecrease"
        />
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
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { navigateTo } from 'nuxt/app';
import { SvgIcon } from '~/shared/ui/svg';
import { UiAlert } from '~/shared/ui/alert';
import { UiButton } from '~/shared/ui/ui-button/button';
import { ButtonCount } from '~/shared/ui/ui-button/button-count';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import {
  ProductImage,
  ProductImageSizes,
} from '~/features/product/card/shared/image';
import { addToCartDesktopText } from '~/features//product-card-grid/model.ts';
import { useStyle } from '~/shared/lib/style.ts';
import type { ProductFromList } from '~/entities/product/model/server-model.ts';
import { OrderItemType } from '~/entities/checkout/model/server-model';
import { useCartStore } from '~/entities/cart/store';
import { useFavoriteStore } from '~/entities/favorite/store';
import { routerName } from '~/router';
import testalcoimgOne from '@/assets/images/testalcoimg1.png';
import testalcoimgTwo from '@/assets/images/testalcoimg2.png';

const { isDesktop } = useDevice();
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
const active = ref(false);
const showAlert = ref(false);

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

function toggleActive() {
  active.value = !active.value;
}

const emits = defineEmits(['similar', 'favorite']);

function onSimilar() {
  emits('similar');
}

const isInFavorites = computed(() => {
  return favoriteStore.favoriteItems.productIds.includes(props.product?.url);
});

function toggleFavorite() {
  favoriteStore.toggleFavorite(props.product?.url);
}

function onIncrease() {
  cartStore.changeCount(props.product.id.toString(), 1, OrderItemType.PRODUCT);
}

function onDecrease() {
  cartStore.changeCount(props.product.id.toString(), -1, OrderItemType.PRODUCT);
}

function openProduct() {
  navigateTo({
    name: routerName.PRODUCT_ID,
    params: { id: props.product?.url },
  });
}

function handleAddToCart() {
  cartStore.changeCount(props.product.id.toString(), 1, OrderItemType.PRODUCT);
}

const copyArticle = async () => {
  try {
    await navigator.clipboard.writeText(props.product.extId ?? '');
    showAlert.value = true;

    setTimeout(() => {
      showAlert.value = false;
    }, 3000);
  } catch (error) {
    console.error(error);
  }
};

const { b } = useStyle('product-card');
</script>

<style scoped lang="scss">
$block: 'product-card';

/* Блок product-card */
.#{$block} {
  border-radius: 16px;
  padding: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: color('white');
  transition: box-shadow 0.2s ease-in-out;
  width: 100%;
  min-width: unset;
  height: 100%;

  @include tablet {
    //min-width: 250px;
    //max-width: 300px;
    padding: 20px;
  }

  &:hover {
    box-shadow: 0 4px 13px 2px rgba(62, 0, 137, 0.11);
  }

  /* Элементы блока - изображение и его части */
  &__image {
    &-top {
      display: flex;
      justify-content: space-between;
      align-items: self-start;
      position: relative;

      @include tablet {
        align-items: center;
      }
    }

    &-top-left {
      display: flex;
      gap: 5px;
      flex-direction: column;
      position: absolute;
      top: 0;
      z-index: 1;

      //@include desktop {
      //  flex-direction: row;
      //}
    }

    &-product {
      height: 156px;
      display: block;

      //@include tablet {
      //  height: 250px;
      //}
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
      bottom: 8px;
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

  &__image-product {
    cursor: pointer;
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

    @include desktop {
      font-size: 14px;
      justify-content: center;
    }
  }

  &__icon-heart,
  &__icon-ring {
    cursor: pointer;
    width: 16px;
    height: 16px;
    position: absolute;
    right: 0;
    z-index: 1;

    @include tablet {
      width: 20px;
      height: 20px;
    }
  }

  &__icon-heart {
    color: color(dark-grey);
    fill: color(white);

    &--is-active {
      fill: color(amethyst-purple);
      color: color(amethyst-purple);
    }
  }

  &__icon-ring {
    right: 30px;

    &--is-active {
      svg {
        fill: color(amethyst-purple);
      }
    }
  }

  /* Элементы блока info */
  &__info {
    padding: 12px 0;
  }

  &__article,
  &__city {
    margin: 4px 0;
    font-size: 12px;
    color: color('dark-grey');

    @include tablet {
      font-size: 14px;
    }
  }

  &__article {
    position: relative;
    cursor: pointer;
    width: max-content;
  }

  &__alert {
    display: none;

    @include small-desktop {
      display: block;
      position: absolute;
      left: 0;
      top: -55px;
    }
  }

  &__unavailable h2 {
    margin-bottom: 0;
    font-size: 20px;
    //height: 210px;
    display: flex;
    align-items: end;
    padding-bottom: 10px;

    @include tablet {
      font-size: 24px;
      //height: 182px;
    }
  }

  &__unavailable > button {
    background-color: color('ghost-lavender');
    color: color('amethyst-purple');
  }

  &__name {
    cursor: pointer;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    align-self: stretch;
    color: color('070607');
    overflow: hidden;
    /* Desktop/SemiBold_16 */
    font-family: Manrope, serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */
    min-height: 45px;
    text-overflow: ellipsis;

    @include tablet {
      -webkit-line-clamp: 2;
      font-size: 16px;
      margin-bottom: 20px;
    }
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
    //height: 210px;
    flex-direction: column;
    align-items: unset;
    justify-content: end;
    display: flex;

    @include tablet {
      //height: 182px;
    }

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
    margin-bottom: 20px;

    @include tablet {
      font-size: 14px;
    }

    &-store {
      &--count {
        color: color('amethyst-purple');
        font-weight: 600;
      }
    }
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
    margin-bottom: 10px;

    @include tablet {
      font-size: 24px;
    }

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

      @include tablet {
        font-size: 14px;
      }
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
