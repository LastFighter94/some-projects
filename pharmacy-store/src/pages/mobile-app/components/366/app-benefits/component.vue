<template>
  <div :class="b()">
    <div :class="b('background')" />

    <div :class="b('content')">
      <div :class="b('description')">
        <p :class="b('description-title')">Быстро, удобно и выгодно</p>

        <div :class="b('description-text')">
          <p>
            Наша команда посвятила много времени разработке мобильного
            приложения 36,6.
          </p>
          <p>
            Мы постоянно совершенствуем работу приложение, чтобы клиенты могли
            забронировать необходимый товар выгодно, быстро и удобно.
          </p>
          <p>
            Интуитивно понятный интерфейс позволяет разобраться с оформлением
            заказа с первых кликов.
          </p>
        </div>
      </div>
    </div>

    <div :class="b('phone-img')" />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('app-benefits');
</script>

<style scoped lang="scss">
$block: 'app-benefits';

.#{$block} {
  position: relative;
  display: flex;
  flex-direction: column;

  @include tablet {
    flex-direction: unset;
  }

  &__background {
    width: 1087.32px;
    height: 479.81px;
    left: -140px;
    position: absolute;
    top: 0;
    z-index: -1;
    background: #4762b2;
    border-radius: 740px;
    transform: matrix(-0.97, -0.24, -0.24, 0.97, 0, 0);

    @include tablet {
      left: -250px;
      width: 727.38px;
      height: 1019.31px;
      transform: rotate(24.45deg);
    }

    @include desktop {
      left: 0;
    }
  }

  &__content {
    color: color(white-light);
    @include tablet {
      display: flex;
      align-items: center;
    }
  }

  &__description {
    padding: 0 16px;

    @include tablet {
      max-width: 405px;
    }

    @include desktop {
      margin-left: 230px;
      margin-top: 110px;
    }
  }

  &__description-title {
    @include fontMedH3Little;
    margin-bottom: 24px;
  }

  &__description-text {
    display: flex;
    flex-direction: column;
    gap: 10px;
    @include fontRegular;
  }

  &__phone-img {
    display: flex;
    align-self: center;
    background-image: url('/mobile-app/366/iphone-mob-app-366.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    width: 345px;
    height: 410px;
    bottom: -57px;
    position: relative;
    z-index: -1;
    overflow: hidden;

    @include tablet {
      width: 792px;
      height: 600px;
    }

    @include small-desktop {
      height: 730px;
    }

    @include desktop {
      width: 655px;
      height: 600px;
      margin-left: 150px;
      bottom: -88px;
    }
  }
}
</style>
