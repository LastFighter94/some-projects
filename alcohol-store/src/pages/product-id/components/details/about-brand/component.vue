<template>
  <div :class="b()">
    <h1 :class="b('title')">О бренде</h1>
    <p :class="b('text')">
      Sun Goddess Pinot Grigio Ramato — изысканное белое полусухое вино,
      изготовленное из винограда сортов Лоурейру и Трейщадура. Лозы выращиваются
      в Лиме, в суб-регионе Виньо Верде.
    </p>
    <NuxtLink to="#" :class="b('button')">
      Больше о бренде <SvgIcon :class="b('icon')" name="arrowRight" />
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('product-details-about-brand');
</script>

<style scoped lang="scss">
$block: 'product-details-about-brand';

.#{$block} {
  margin-top: 28px;

  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include tablet {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__text {
    margin-top: 12px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include tablet {
      font-size: 16px;
    }
  }

  &__button {
    display: flex;
    align-items: center;
    margin-top: 14px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    text-decoration: none;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }
}
</style>
