<template>
  <div :class="b()">
    <h1 :class="b('title')">ООО «АНТРО»</h1>
    <p :class="b('text')">ИНН 5501199587</p>
    <p :class="b('text')">КПП 1655265521 / 165501001</p>
    <p :class="b('text')">ОГРН ОГРНИП 5501199587</p>

    <p :class="b('address')">Юридический адрес</p>
    <p :class="b('address-text')">
      г. Санкт-Петербург, Грибоедова, д. 40, офис 302
    </p>
    <p :class="b('name-surname')">ФИО руководителя</p>
    <p :class="b('full-name')">Щербина Константин Анатольевич</p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('legal-entity-info');
</script>

<style scoped lang="scss">
$block: 'legal-entity-info';

.#{$block} {
  &__title {
    margin: 20px 0 10px 0;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include tablet {
      margin: 24px 0 12px 0;
      font-size: 16px;
      font-weight: 500;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__text {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 140%;

    @include tablet {
      font-size: 16px;
    }
  }

  &__address,
  &__name-surname {
    margin-top: 10px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      margin-top: 12px;
    }
  }

  &__address-text,
  &__full-name {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__address-text {
    margin-top: 4px;
  }

  &__full-name {
    margin-top: 2px;
  }
}
</style>
