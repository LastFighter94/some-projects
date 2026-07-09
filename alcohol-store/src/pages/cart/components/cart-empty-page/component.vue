<template>
  <div :class="b()">
    <img :class="b('image')" :src="EmptyImage" alt="" />
    <p :class="b('title')">Ваша корзина пуста</p>
    <p :class="b('text')">
      Перейдите в каталог, чтобы выбрать товар и оформить заказ
    </p>
    <NuxtLink :class="b('link')" :to="{ name: routerName.CATALOG }">
      <UiButton
        :class="b('button')"
        name="В каталог"
        :size="BtnSizes.VerySlim"
      />
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import EmptyImage from '~/assets/images/cart-empty-image.png';
import { useStyle } from '~/shared/lib/style';
import { routerName, currentPages } from '~/router';

const { b } = useStyle('cart-empty-page');
</script>

<style scoped lang="scss">
$block: 'cart-empty-page';

.#{$block} {
  display: flex;
  flex-direction: column;
  align-items: center;

  &__image {
    max-width: 270px;
    height: 242px;
  }

  &__title {
    margin-top: 20px;
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 36px;
      line-height: 130%;
    }
  }

  &__text {
    margin-top: 12px;
    color: color(dark-grey);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    max-width: 285px;
    text-align: center;

    @include small-desktop {
      letter-spacing: 0.16px;
      max-width: 290px;
    }
  }

  &__button {
    margin-top: 20px;
    width: 230px;
    height: 46px;

    @include small-desktop {
      margin-top: 24px;
      width: 200px;
      height: 50px;
    }
  }

  &__link {
    text-decoration: none;
  }
}
</style>
