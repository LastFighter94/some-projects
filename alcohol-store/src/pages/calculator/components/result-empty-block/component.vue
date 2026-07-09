<template>
  <div :class="b()">
    <p :class="b('title')">Результат</p>
    <p :class="b('info')">
      Укажите параметры слева, а мы рассчитаем ориентировочный объем алкоголя и
      порекомендуем напитки для вашего мероприятия.
    </p>
    <p :class="b('text')">Расчеты не учитывают специфику мероприятия.</p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('result-empty-block');
</script>

<style scoped lang="scss">
$block: 'result-empty-block';

.#{$block} {
  width: 100%;
  height: max-content;
  padding: 20px 16px;
  border-radius: 16px;
  background-color: color(light-grey);

  @include small-desktop {
    max-width: 670px;
    padding: 24px;
  }

  &__title {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
    }
  }

  &__info,
  &__text {
    margin-top: 14px;
    color: color(graphite);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__text {
    margin-top: 8px;

    @include small-desktop {
      margin-top: 6px;
    }
  }
}
</style>
