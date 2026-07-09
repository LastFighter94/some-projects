<template>
  <div :class="b(true)">
    <p :class="b('title')">Оплата банковской картой</p>

    <div :class="b('head')">
      <p>
        Банковской картой можно оплатить заказа на кассе непосредственно в
        аптеке при получении заказа, вместе с заказом получаете все необходимые
        документы и кассовый чек. Кассовый чек может быть направлен в
        электронном в виде или распечатан по вашему требованию.
      </p>
      <p>
        Копии сертификатов и лицензий предоставляются по предварительному
        запросу.
      </p>
      <p>
        Чтобы оплатить заказ банковской картой на кассе непосредственно в
        аптеке, при оформлении заказа выберите способ получения «Забрать из
        аптеки» и нажмите «Оформить заказ».
      </p>
    </div>

    <p>К оплате принимаются банковские карты:</p>

    <ul :class="b('list')">
      <li v-for="(item, index) in list" :key="index" :class="b('list-item')">
        {{ item }}
      </li>
    </ul>

    <img :src="CardsImage" alt="" :class="b('cards-image')" />

    <p>
      Обратите внимание! Мы не принимаем к оплате банковские карты, выпущенные
      зарубежными банками за пределами Российской Федерации.
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import CardsImage from '@/public/payment-types/cards.jpg';
import { useStyle } from '@/shared/lib/style';

const list = ref([
  'VISA, MasterCard, МИР;',
  'VISA Electron/Plus, Cirrus/Maestro;',
  'Халва, Совесть.',
]);

const { b } = useStyle('payment-type-card');
</script>

<style scoped lang="scss">
$block: 'payment-type-card';

.#{$block} {
  @include fontCapture();

  @include small-desktop {
    @include fontRegular;
  }

  &__head {
    margin-bottom: 10px;
  }

  &__list {
    margin: 10px 0 10px 0;
    padding-left: 16px;
  }

  &__list-item {
    &::marker {
      color: color(primary);
    }
  }

  &__cards-image {
    max-width: 460px;
    width: 100%;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontMedH2;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      margin-bottom: 5px;
      @include fontMedH3;
    }
  }
}
</style>
