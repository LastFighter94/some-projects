<template>
  <div :class="b()">
    <SvgIcon name="availability" :class="b('icon')" width="24" height="24" />
    <div :class="b('info')">
      <p :class="b('number')">Ваш заказ №2337920 успешно оформлен</p>
      <p :class="b('status')">
        Отследить статус вашего заказа можно
        <NuxtLink :class="b('link')" to="#">в личном кабинете</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('order');
</script>

<style scoped lang="scss">
$block: 'order';

.#{$block} {
  display: flex;
  gap: 14px;
  margin-top: 24px;
  border-bottom: 1px solid color(grey-line);
  padding-bottom: 16px;

  @include tablet {
    margin-top: 32px;
    border: none;
    padding-bottom: unset;
  }

  &__icon {
    color: color(amethyst-purple);
  }

  &__number {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include tablet {
      font-size: 24px;
      font-weight: 700;
    }
  }

  &__status {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    margin-top: 6px;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
      margin-top: 12px;
    }
  }

  &__link {
    text-decoration: none;
    color: color(amethyst-purple);
  }
}
</style>
