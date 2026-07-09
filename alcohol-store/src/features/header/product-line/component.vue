<template>
  <div v-if="isProductPage" :class="b()">
    <div :class="b('left')">
      <div :class="b('image')">
        <img :src="image" alt="image" />
      </div>

      <div :class="b('description')">
        <p :class="b('text')">
          Вино розовое полусухое Sun Goddess Pinot Grigio Ramato 2021 г.
        </p>

        <div :class="b('stars')">
          <SvgIcon
            v-for="(val, index) in maxRating"
            :key="index"
            name="star20"
            width="14"
            height="14"
            :class="[
              b('icon-star'),
              { [b('icon-star--active')]: val <= rating },
            ]"
          />
          <p :class="b('rating')">6 отзывов</p>
        </div>
      </div>
    </div>

    <div :class="b('right')">
      <p :class="b('price')">от 2 924 ₽</p>

      <UiButton :class="b('button')" :size="BtnSizes.Slim" name="В корзину" />

      <UiButton
        v-if="!showProductCounter"
        :class="b('button')"
        :size="BtnSizes.Slim"
        :color="BtnColors.GhostLavender"
        name="Купить сейчас"
        @click="count = 1"
      />

      <ButtonCount
        v-else
        v-model="count"
        :class="b('counter')"
        :min="0"
        :max="10"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import image from '~/assets/images/product/image.png';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { SvgIcon } from '~/shared/ui/svg';
import { ButtonCount } from '~/shared/ui/ui-button/button-count';
import { useStyle } from '~/shared/lib/style';

withDefaults(
  defineProps<{
    isProductPage?: boolean;
  }>(),
  {
    isProductPage: false,
  },
);

const maxRating = ref(5);
const rating = ref(4);
const count = ref(0);
const showProductCounter = computed(() => count.value > 0);

const { b } = useStyle('header-product-line');
</script>

<style scoped lang="scss">
$block: 'header-product-line';

.#{$block} {
  display: none;
  @include small-desktop {
    padding: 9px 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: color(white);
    border-radius: 0 0 32px 32px;
    border-top: 1px solid color(grey-line);
    box-shadow: 0 11px 18.3px 0 rgba(16, 0, 36, 0.05);
  }

  &__image {
    width: 50px;
    height: 50px;

    img {
      width: 100%;
      height: 100%;
      object-fit: inherit;
    }
  }

  &__description {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__text {
    color: color(dark-violet);
    text-overflow: ellipsis;
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
  }

  &__rating {
    margin-left: 6px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;
    transition: color 0.3s;

    @include hover {
      color: color(bluebell);
    }
  }

  &__left {
    display: flex;
    gap: 12px;
  }

  &__stars {
    display: flex;
    align-items: center;
  }

  &__icon-star {
    color: color(low-violet);
  }

  &__icon-star--active {
    color: color(amethyst-purple);
  }

  &__right {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__price {
    margin-right: 4px;
    color: color(dark-violet);
    font-size: 20px;
    font-weight: 600;
    line-height: 130%;
  }

  &__button {
    width: 154px;
    white-space: nowrap;
  }

  &__counter {
    width: 154px;
    height: 40px;
  }
}
</style>
