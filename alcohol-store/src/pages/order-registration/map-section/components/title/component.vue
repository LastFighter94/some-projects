<template>
  <div :class="b()">
    <p>
      Ваш город Москва

      <SvgIcon :name="'arrowRight'" />
    </p>
    <h1>Выберите магазин</h1>
    <h3>
      Выберите магазин на карте или воспользуйтесь поиском по названию улицы
    </h3>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('product-map-section-order-register-title');
</script>

<style scoped lang="scss">
$block: 'product-map-section-order-register-title';

.#{$block} {
  font-family: Manrope, serif;

  > h1 {
    font-size: 22px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 26.4px */
    color: color('text-pr');
    margin-bottom: 8px;
    margin-top: 16px;

    @include tablet {
      font-size: 24px;
      margin-bottom: 12px;
    }
  }

  > h3 {
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
    color: color('dark-grey');

    @include tablet {
      font-size: 16px;
      font-style: normal;
      font-weight: 500;
      line-height: 140%; /* 22.4px */
      letter-spacing: 0.16px;
    }
  }
  > p {
    display: flex;
    padding: 10px 16px;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;
    border-radius: 16px;
    background-color: color('soft-violet');
  }
}
</style>
