<template>
  <div :class="b()">
    <div :class="b('background-hub')" />

    <div :class="b('club-cards')" />

    <div :class="b('content')">
      <div :class="b('description')">
        <p :class="b('title')">Получайте двойные бонусы</p>

        <div :class="b('description-text')">
          <p>
            Новая программа лояльности клуба 36,6 – еще больше привилегий
            постоянным покупателям.
          </p>
          <p :class="b('bonus-text')">
            Начислим х2 бонусов за заказы оформленные в мобильном приложении
          </p>
          <p>Экономить просто с мобильным приложением 36,6!</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('cash-back');
</script>

<style scoped lang="scss">
$block: 'cash-back';

.#{$block} {
  position: relative;
  display: flex;
  flex-direction: column-reverse;

  @include tablet {
    flex-direction: unset;
    align-items: center;
  }

  @include desktop {
    margin-top: 77px;
  }

  &__background-hub {
    right: -56px;
    top: 35px;
    transform: matrix(-0.99, 0.15, 0.15, 0.99, 0, 0);
    position: absolute;
    width: 1143.53px;
    height: 375.79px;
    z-index: -1;
    background: #4762b2;
    border-radius: 740px;

    @include tablet {
      right: -652px;
      top: 130px;
      transform: rotate(7.78deg);
    }

    @include small-desktop {
      right: -600px;
    }

    @include desktop {
      right: -400px;
    }

    @include over-desktop {
      right: -340px;
    }
  }

  &__club-cards {
    background-image: url('/mobile-app/366/mobile-app-club-cards.svg');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    width: 100%;
    height: 420px;
    margin-top: 60px;

    @include tablet {
      width: 50%;
      height: 555px;
      margin: 0;
    }
  }

  &__description {
    color: color(white-light);
    padding: 30px 16px;
    @include fontRegular;

    @include small-tablet {
      margin-top: 80px;
      padding: 0 16px;
    }

    @include tablet {
      max-width: 436px;
      margin: 0 0 0 90px;
      padding: 0;
    }
  }

  &__title {
    @include fontMedH3Little;
    line-height: 30px;
    margin-bottom: 25px;
  }

  &__bonus-text {
    @include fontCapture(19px);
    color: #bdf427;

    @include tablet {
      @include fontRegular15;
      line-height: 22px;
    }

    @include desktop {
      @include fontRegular;
    }
  }

  &__description-text {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
}
</style>
