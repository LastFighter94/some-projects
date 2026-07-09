<template>
  <div :class="b()">
    <div :class="b('desktop-vectors')">
      <img :class="b('vector')" :src="Vector" alt="vector" />
      <img :class="b('vector-dots')" :src="VectorDots" alt="vector" />
    </div>

    <div :class="b('mobile-vectors')">
      <img :class="b('vector-small')" :src="VectorMobile" alt="vector" />
      <img :class="b('vector-dots-small')" :src="VectorDots" alt="vector" />
    </div>
    <h2 :class="b('title')">Мы создали вам личный кабинет</h2>
    <div :class="b('row-block')">
      <div :class="b('row')">
        <SvgIcon
          width="24"
          height="24"
          name="truckDelivery"
          :class="b('icon')"
        />
        Отслеживайте статус заказа
      </div>
      <div :class="b('row')">
        <SvgIcon width="24" height="24" name="shoppingBag" :class="b('icon')" />
        Совершайте покупки, получайте персональную скидку
      </div>
      <div :class="b('row')">
        <SvgIcon width="24" height="24" name="tag" :class="b('icon')" />
        Пользуйтесь специальными предложениями
      </div>
    </div>
    <ButtonLink
      :class="b('link')"
      name="Перейти в личный кабинет"
      icon="arrowRight"
    />
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { ButtonLink } from '~/shared/ui/ui-button/button-link';
import Vector from '~/assets/images/vector.png';
import VectorMobile from '~/assets/images/vector-mobile.png';
import VectorDots from '~/assets/images/vector-dots.png';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('thanks-for-order-lk');
</script>

<style scoped lang="scss">
$block: 'thanks-for-order-lk';

.#{$block} {
  position: relative;
  background-color: color(light-grey);
  margin-top: 40px;
  padding: 24px 30px;
  border-radius: 24px;
  overflow: hidden;

  @include tablet {
    margin-top: 80px;
    padding: 50px;
    border-radius: 32px;
  }

  &__desktop-vectors {
    display: none;

    @include tablet {
      display: block;
      position: relative;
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
    max-height: 343px;
    width: 113px;
    top: 0;
    right: -30px;
  }

  &__vector-dots-small {
    position: relative;
    top: 223px;
    right: -272px;
    width: 64px;
    height: 60px;
  }

  &__title {
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;

    @include tablet {
      font-size: 36px;
      line-height: 130%;
    }
  }

  &__row-block {
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include tablet {
      margin-top: 20px;
      gap: 16px;
    }
  }

  &__row {
    display: flex;
    gap: 8px;
    color: color(graphite);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    letter-spacing: 0.16px;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__icon {
    color: color(amethyst-purple);
  }

  &__link {
    margin-top: 20px;

    @include tablet {
      margin-top: 25px;
    }
  }
}
</style>
