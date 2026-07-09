<template>
  <div :class="b(true)">
    <p :class="b('title')">
      Информация об уполномоченных федеральных органах исполнительной власти,
      осуществляющих контроль за дистанционной торговлей лекарственными
      препаратами
    </p>

    <div :class="b('description')">
      <p>
        Сведения об уполномоченных федеральных органах исполнительной власти,
        осуществляющих контроль за розничной продажей лекарственных препаратов
        дистанционным способом:
      </p>
      <p>Федеральная служба по надзору в сфере здравоохранения</p>
      <p>109074, Москва, Славянская площадь, д. 4, стр. 1,</p>
      <div>
        <a :class="b('phone')" href="tel:+74956984538">+7 (495) 698-45-38,</a>
        <a :class="b('phone')" href="tel:+74995780230">+7 (499) 578-02-30</a>
      </div>
      <p>
        Актуальные сведения о Федеральной службе по надзору в сфере
        здравоохранения, а также форма обратной связи размещены на сайте
        <NuxtLink :class="b('link')" :to="link">
          https://roszdravnadzor.gov.ru/
        </NuxtLink>
      </p>
    </div>
    <div :class="b('sellers-info')">
      <p :class="b('sellers-title')">Информация о продавцах</p>

      <ul :class="b('list')">
        <li
          v-for="(item, index) in sellersList"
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
import { ref } from 'vue';
import { useStyle } from '@/shared/lib/style';

const link = ref('https://roszdravnadzor.gov.ru/');

const sellersList = ref([
  'ООО «Аптека-А.в.е-1»',
  'ООО «Аптека-А.в.е»',
  'ООО «Калина Фарма»',
  'ООО «Аптека 36,6»',
  'ООО «Аптека 36,6+»',
]);

const { b } = useStyle('federal-agencies-info');
</script>

<style scoped lang="scss">
$block: 'federal-agencies-info';

.#{$block} {
  @include fontCapture();

  @include small-desktop {
    @include fontRegular;
  }

  &__title {
    margin-bottom: 10px;
  }

  &__sellers-title {
    margin-bottom: 5px;
  }

  &__description {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__link {
    color: color(primary);
    text-decoration: none;
    @include hover {
      color: color(secondary);
    }
  }

  &__phone {
    text-decoration: none;
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }

  &__list {
    padding-left: 16px;
  }

  &__list-item {
    &::marker {
      color: color(primary);
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontMedH3Little;

      @include tablet {
        @include fontMedH2;
      }

      @include desktop {
        @include fontMed34;
      }
    }

    &__sellers-title {
      @include fontH4;

      @include small-desktop {
        @include fontMedH3;
      }
    }

    &__description {
      margin-bottom: 20px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontMedH3;
    }

    &__sellers-title {
      @include fontMedH3;
    }

    &__description {
      margin-bottom: 10px;
    }
  }
}
</style>
