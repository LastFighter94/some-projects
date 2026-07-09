<template>
  <div :class="b()">
    <div :class="b('top')">
      <div :class="b('desktop-vectors')">
        <img :class="b('vector')" :src="Vector" alt="vector" />
        <img :class="b('vector-dots')" :src="VectorDots" alt="vector" />
      </div>

      <div :class="b('mobile-vectors')">
        <img :class="b('vector-small')" :src="VectorMobile" alt="vector" />
        <img :class="b('vector-dots-small')" :src="VectorDots" alt="vector" />
      </div>

      <div :class="b('top-left')">
        <p :class="b('title')">Контакты</p>
        <p :class="b('text')">
          Если у вас есть вопросы или вы хотите узнать больше о наших товарах и
          услугах, свяжитесь с нами
        </p>
      </div>
      <div :class="b('top-right')">
        <div :class="b('phone')">
          <p :class="b('text')">Телефон</p>
          <p :class="b('text-purple')">+7 495 149-97-79</p>
        </div>
        <div :class="b('mail')">
          <p :class="b('text')">Почта</p>
          <p :class="b('text-purple')">info@winestreet.ru</p>
        </div>
      </div>
    </div>

    <div :class="b('bottom')">
      <NuxtLink :to="routerName.LICENSES" :class="b('button-container')">
        <ButtonLink name="Лицензии и документы" icon="arrowUpRight" />
      </NuxtLink>
      <NuxtLink to="/" :class="b('button-container')">
        <ButtonLink name="Реквизиты компании" icon="arrowUpRight" />
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ButtonLink } from '~/shared/ui/ui-button/button-link';
import Vector from '~/assets/images/vector.png';
import VectorMobile from '~/assets/images/vector-mobile.png';
import VectorDots from '~/assets/images/vector-dots.png';
import { routerName } from '~/router';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('about-us-contacts');
</script>

<style scoped lang="scss">
$block: 'about-us-contacts';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  margin-top: 40px;

  @include small-desktop {
    margin-top: 80px;
    gap: 12px;
  }

  &__top {
    position: relative;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    gap: 16px;
    padding: 24px 20px;
    border-radius: 24px;
    background-color: color(light-grey);

    @include small-desktop {
      padding: 40px 40px 44px 40px;
      flex-direction: row;
      gap: unset;
      justify-content: space-between;
    }

    &-left {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    &-right {
      display: flex;
      flex-direction: column;
      gap: 12px;

      @include small-desktop {
        flex-direction: row;
        gap: 52px;
      }
    }
  }

  &__desktop-vectors {
    display: none;

    @include tablet {
      display: block;
      position: absolute;
      right: -66px;
      top: -15px;
    }
  }

  &__vector {
    position: absolute;
    top: -50px;
    right: 69px;
    max-width: 380px;
    height: 317px;
  }

  &__vector-dots {
    width: 120px;
    height: 110px;
    position: absolute;
    right: 195px;
    top: 90px;
  }

  &__mobile-vectors {
    position: relative;
    height: 0;

    @include tablet {
      display: none;
    }
  }

  &__vector-small {
    position: absolute;
    height: 270px;
    width: 113px;
    top: -10px;
    right: -30px;
  }

  &__vector-dots-small {
    position: absolute;
    top: 230px;
    right: -30px;
    width: 64px;
    height: 60px;
  }

  &__title {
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
    max-width: 426px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__text-purple {
    margin-top: 2px;
    color: color(amethyst-purple);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 28px;
      font-weight: 600;
      line-height: 140%;
    }
  }

  &__bottom {
    display: flex;
    flex-direction: column;
    gap: 8px;

    @include small-desktop {
      flex-direction: row;
      gap: 12px;
    }
  }

  &__button-container {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 13px 16px;
    border-radius: 70px;
    background-color: color(light-grey);
    text-decoration: none;
  }
}
</style>
