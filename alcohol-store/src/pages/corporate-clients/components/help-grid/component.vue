<template>
  <div :class="b()">
    <div :class="b('item')">
      <img
        :src="CorporateClientsCalc"
        alt="Калькулятор алкоголя"
        :class="b('img', { calc: true })"
      />

      <p :class="b('title')">
        Поможем рассчитать и подобрать алкоголь для мероприятия
      </p>
      <p :class="b('text')">
        Калькулятор алкоголя позволяет рассчитать ориентировочный объем алкоголя
      </p>
      <NuxtLink :to="{ name: routerName.CALCULATOR }" :class="b('link')">
        Открыть калькулятор
        <SvgIcon name="arrowRight" />
      </NuxtLink>
    </div>
    <div :class="b('item')">
      <img
        :src="CorporateClientsDelivery"
        alt="Доставим товар"
        :class="b('img', { delivery: true })"
      />

      <p :class="b('title')">
        Доставим товар, даже если в вашем городе нет ПВЗ
      </p>
      <p :class="b('text')">
        При оформлении заказа выберите доставку курьером. Доставляем от 3-х
        дней.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import CorporateClientsCalc from '~/assets/images/corporate-clients/calc.svg';
import CorporateClientsDelivery from '~/assets/images/corporate-clients/delivery.svg';
import { routerName } from '~/router';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('corporate-help');
</script>

<style scoped lang="scss">
$block: corporate-help;

.#{$block} {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;

  @include small-desktop {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  &__item {
    position: relative;
    height: 280px;
    padding: 16px;
    background-color: color(light-grey);
    border-radius: 16px;
    overflow: hidden;

    @include tablet {
      padding: 32px 24px;
    }
  }

  &__img {
    position: absolute;
    user-select: none;
  }

  &__img--calc {
    bottom: 12px;
    right: 18px;
    height: 105px;

    @include tablet {
      bottom: 20px;
      height: auto;
    }

    @include small-desktop {
      height: 130px;
    }

    @include desktop {
      height: 180px;
    }

    @include over-desktop {
      right: 29px;
      height: auto;
    }
  }

  &__img--delivery {
    bottom: 16px;
    right: 23px;
    height: 100px;

    @include tablet {
      bottom: 27px;
      height: auto;
    }

    @include small-desktop {
      height: 110px;
    }

    @include desktop {
      height: 160px;
    }

    @include over-desktop {
      right: 35px;
      height: auto;
    }
  }

  &__title,
  &__text {
    @include tablet {
      max-width: 410px;
    }
  }

  &__title {
    @include font(h4);
  }

  &__text {
    margin-top: 12px;
    color: color(dark-grey);

    @include font(bodyMed);
  }

  &__link {
    display: flex;
    align-items: center;
    column-gap: 4px;
    margin-top: 16px;
    color: color(amethyst-purple);
    text-decoration: none;

    @include font(bodySemiBold);
  }
}
</style>
