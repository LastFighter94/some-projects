<template>
  <div :class="b()">
    <div :class="b('info-block')">
      <p :class="b('title')">О компании</p>
      <p :class="b('text')">
        Компания WineStreet была основана в 2008 году. Для удобства клиентов мы
        создали первый алкогольный гипермаркет, чтобы вы могли зарезервировать
        нужный товар в удобном для вас магазине или мы доставим ваш заказ в
        магазин, выбранный вами из списка партнерских точек продаж алкогольной
        продукции.
      </p>
    </div>
    <div :class="b('gallery')">
      <img :class="b('image-large')" :src="AboutUsGirlImage" alt="" />
      <img :class="b('image')" :src="AboutUsCoffeeImage" alt="" />
      <img :class="b('image')" :src="AboutUsBoyImage" alt="" />
    </div>
  </div>
</template>

<script setup lang="ts">
import AboutUsGirlImage from '~/assets/images/about-us/about-us1.png';
import AboutUsCoffeeImage from '~/assets/images/about-us/about-us2.png';
import AboutUsBoyImage from '~/assets/images/about-us/about-us3.png';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('about-us-company');
</script>

<style scoped lang="scss">
$block: 'about-us-company';

.#{$block} {
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @include small-desktop {
    margin-top: 80px;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  &__info-block {
    display: flex;
    flex-direction: column;
    gap: 16px;

    @include small-desktop {
      max-width: 480px;
    }
  }

  &__title {
    color: color(dark-violeet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 36px;
      line-height: 130%;
    }
  }

  &__text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__gallery {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    height: 210px;

    @include small-desktop {
      height: 320px;
    }
  }

  &__image,
  &__image-large {
    max-width: 92px;
    height: 100%;
    border-radius: 16px;
    object-fit: cover;
  }

  &__image {
    @include small-desktop {
      max-width: 220px;
    }
  }

  &__image-large {
    max-width: 144px;

    @include small-desktop {
      max-width: 321px;
    }
  }
}
</style>
