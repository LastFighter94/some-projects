<template>
  <div :class="b()">
    <div :class="b('info-block')">
      <p :class="b('text')">
        Широкий выбор алкоголя на все случаи жизни. Откройте для себя
        коллекционные напитки, дополните ужин изысканными вкусами, порадуйте
        друзей вкусными подарками и теплой атмосферой праздника.
      </p>

      <p :class="b('title')">Более 50 000 позиций</p>
    </div>
    <MainCatalogGrid :items="assortmentItemsData" />
  </div>
</template>

<script setup lang="ts">
import { MainCatalogGrid } from '~/features/main-catalog-grid';
import { assortmentItemsData } from '~/pages/about-us/components/assortment/model';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('about-us-assortment');
</script>

<style scoped lang="scss">
$block: 'about-us-assortment';

.#{$block} {
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @include small-desktop {
    margin-top: 80px;
    gap: 28px;
  }

  &__info-block {
    display: flex;
    flex-direction: column-reverse;
    gap: 16px;

    @include small-desktop {
      flex-direction: column;
    }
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
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      max-width: 632px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }
}
</style>
