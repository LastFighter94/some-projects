<template>
  <div :class="b()">
    <div>
      <p
        v-for="(item, index) in warrantyPageData366.description"
        :key="index"
        :class="b('text')"
      >
        {{ item }}
      </p>

      <ul :class="b('list')">
        <li
          v-for="(item, index) in warrantyPageData366.consumerRequirements"
          :key="index"
          :class="b('list-item')"
        >
          {{ item }}
        </li>
      </ul>

      <p :class="b('text')">{{ warrantyPageData366.warrantyPeriod }}</p>
    </div>

    <div>
      <p :class="b('text')">
        Операции по обмену и возврату не производятся в отношении товаров
        надлежащего качества, входящих в категории:
      </p>

      <ul :class="b('list')">
        <li
          v-for="(item, index) in warrantyPageData366.categories"
          :key="index"
          :class="b('list-item')"
        >
          {{ item }}
        </li>
      </ul>

      <p :class="b('text')">
        Полный список товаров представлен в Законе «О защите прав потребителей»
        и ПП N 2463 от 31.12. 2020.
      </p>
      <p :class="b('text')">
        Медикаменты и медицинские изделия можно выкупить в аптеке, выбранной при
        бронировании товара.
      </p>
      <p :class="b('text')">
        Лицензия на фармацевтическую деятельность сети аптек 36,6.
      </p>
      <p :class="b('text')">
        Дополнительную информацию можно получить по телефону: (495) 797-63-36 —
        для Москвы и Подмосковья, (812) 449-63-36 — для Санкт-Петербурга и
        Ленинградской области.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { warrantyPageData366 } from '@/pages/warranty/components/content/model';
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
}
</style>
