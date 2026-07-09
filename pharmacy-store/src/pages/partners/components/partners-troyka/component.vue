<template>
  <div :class="b(true)">
    <div :class="b('content')">
      <img :src="TroykaImage" alt="" :class="b('image')" />
      <div>
        <div :class="b('head')">
          <p :class="b('title')">Запрягай Тройку! В аптеку!</p>
          <p :class="b('head-description')">
            Аптеки {{ currentPharmacyName }} - официальный партнер программы
            лояльности ГОРОД.
          </p>
        </div>

        <div :class="b('description')">
          <p>
            Все, кто пользуется общественным транспортом, ценит свободу и
            удобство передвижения, давно стали обладателями карты Тройка, а
            значит могут стать участниками самой крупной программы лояльности
            ГОРОД.
          </p>
          <p>
            Ее девиз – весь город на карте. И это правда. Более 5000
            магазинов-партнеров принимают карту Тройка, начисляя и списывая
            бонусы за покупки. Теперь к ним присоединились и аптеки
            {{ currentPharmacyName }}. До 9% от каждой покупки с картой Тройка
            возвращается бонусами на карту. Скидки до 40% за счет бонусов.
          </p>
          <p>Бонусы нельзя использовать для оплаты интернет-заказов.</p>
          <p>Отвечаем на вопросы о программе ГОРОД:</p>
        </div>

        <div>
          <ul :class="b('list')">
            <li
              v-for="(item, index) in list"
              :key="index"
              :class="b('list-item')"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import TroykaImage from '@/public/partners/troyka.jpg';
import { useStyle } from '@/shared/lib/style';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const currentPharmacyName = computed(() => {
  return isDefaultTheme ? '36,6' : 'ГОРЗДРАВ';
});

const list = ref([
  'Как получить бонусы? Все держатели карт Тройка могут получать бонусы при каждом пополнении карты Тройка, а также при совершении покупок у партнеров Программы в магазинах, ресторанах, аптеках и развлекательных центрах в городе и интернете.',
  'Как потратить бонусы? Потратить бонусы могут только зарегистрированные участники программы Город. Регистрация доступна на сайте https://gorodtroika.ru/  или в мобильном приложении Город. Бонусами можно пополнить карту «Тройка», либо обменять на скидки при покупках у Партнеров Программы. 1 Бонус = 1 рубль.',
  'Как узнать баланс бонусного счета карты? Баланс бонусного счета можно проверить любым из следующих способов: в личном кабинете на сайте Программы/или в мобильном приложении Программы; по телефону службы поддержки: +7 (495) 123-33-00; на кассе, где доступно списание бонусов.',
  'Можно ли получить или потратить бонусы при оплате покупок на кассе, не имея при себе карты Тройка? Да, для этого необходимо предъявить штрих-код, расположенный в мобильном приложении «Город».',
  'Можно ли оплатить покупку одновременно с нескольких карт Тройка? При оплате покупки бонусы можно использовать только с одной карты «Тройка» Желаем удачных покупок!',
  'Программа лояльности «Город» действует с 01.01.2017 и не ограничена сроком действия. Организатор Программы – ООО «Народная карта» ОГРН 1137746823994. Правила Программы смотрите здесь: https://gorodtroika.ru/help/rules',
]);

const { b } = useStyle('partners-troyka');
</script>

<style scoped lang="scss">
$block: 'partners-troyka';

.#{$block} {
  margin-bottom: 20px;

  &__image {
    max-width: 300px;
    width: 100%;
    max-height: 300px;
  }

  &__content {
    @include tablet {
      display: flex;
      gap: 50px;
    }
  }

  &__head {
    display: flex;
    flex-direction: column;
    margin-bottom: 10px;
  }

  &__description {
    @include fontCapture(19px);
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 10px;

    @include small-desktop {
      @include fontRegular;
    }
  }

  &__list {
    padding-left: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__list-item {
    &::marker {
      color: color(primary);
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__image {
      border-radius: 15px;
    }

    &__title {
      @include fontMedH2(33.6px);
    }

    &__head {
      gap: 20px;
    }

    &__head-description {
      @include fontMedH4;
      line-height: 20px;
      font-weight: 700;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontMedH3;
    }

    &__head-description {
      @include fontBoldRegular;
    }
  }
}
</style>
