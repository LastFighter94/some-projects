<template>
  <div :class="b()">
    <p :class="b('title')">Мы работаем официально</p>
    <p :class="b('text')">
      Наш магазин имеет официальную лицензию на продажу алкогольной продукции.
      Мы гарантируем подлинность и высокое качество всех представленных товаров
    </p>
    <UiButton
      :class="b('button')"
      name="Посмотреть лицензию"
      :size="BtnSizes.VerySlim"
    />
  </div>
</template>

<script setup lang="ts">
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('official-work-banner');
</script>

<style scoped lang="scss">
$block: 'official-work-banner';

.#{$block} {
  overflow: hidden;
  padding: 20px;
  background-color: color(light-grey);
  border-radius: 16px;
  background-image: url('@/assets/images/licenses/official-work-banner-mobile.png');
  background-repeat: no-repeat;
  background-position: top right;
  background-size: 220px 150px;

  @include small-desktop {
    padding: 50px 50px 46px 50px;
    border-radius: 32px;
    background-image: url('@/assets/images/licenses/official-work-banner-desktop.png');
    background-repeat: no-repeat;
    background-position: right;
    background-size: 640px 300px;
  }

  &__title {
    color: color(dark-violet);
    max-width: 200px;
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;
    margin-top: 90px;

    @include small-desktop {
      margin-top: unset;
      max-width: unset;
      font-size: 36px;
      line-height: 130%;
    }
  }

  &__text {
    margin-top: 12px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      max-width: 540px;
      margin-top: 16px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__button {
    margin-top: 24px;
    width: 100%;
    height: 46px;

    @include small-desktop {
      margin-top: 20px;
      width: 227px;
      height: 50px;
    }
  }
}
</style>
