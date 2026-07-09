<template>
  <div :class="b()">
    <div>
      <p :class="b('text')">{{ warrantyPageDataGZ.description }}</p>
      <ul :class="b('list')">
        <li
          v-for="(item, index) in warrantyPageDataGZ.nonChangeableProducts"
          :key="index"
          :class="b('list-item')"
        >
          {{ item }}
        </li>
      </ul>
    </div>

    <p :class="b('section-title')">
      Возврат медицинской техники ненадлежащего качества осуществляется продавцу
      товара (в аптечную организацию, в которой приобретен товар).
    </p>
    <div>
      <p :class="b('text')">{{ warrantyPageDataGZ.warrantyPeriod }}</p>
      <ul :class="b('list')">
        <li
          v-for="(item, index) in warrantyPageDataGZ.consumerRequirements"
          :key="index"
          :class="b('list-item')"
        >
          {{ item }}
        </li>
      </ul>
      <p :class="b('text')">
        {{ warrantyPageDataGZ.warrantyResponsibility }}
      </p>
    </div>

    <p :class="b('section-title')">С какого момента начинается гарантия?</p>
    <div>
      <ul :class="b('list')">
        <li
          v-for="(item, index) in warrantyPageDataGZ.warrantyDate"
          :key="index"
          :class="b('list-item')"
        >
          {{ item }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { warrantyPageDataGZ } from '@/pages/warranty/components/content/model';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('warranty-366');
</script>

<style scoped lang="scss">
$block: 'warranty-366';

.#{$block} {
  @include fontCapture();

  @include small-desktop {
    @include fontRegular;
  }

  &__title {
    margin-bottom: 10px;
  }

  &__text {
    margin-bottom: 10px;
  }

  &__list {
    padding-left: 16px;
    margin-bottom: 10px;
  }

  &__list-item {
    &::marker {
      color: color(primary);
    }
  }

  &__section-title {
    margin-bottom: 10px;
    @include fontBoldCapture;

    @include small-desktop {
      @include fontBoldRegular;
    }
  }
}
</style>
