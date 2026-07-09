<template>
  <div :class="b(true)">
    <h1 :class="b('title')">Уважаемый Арендодатель!</h1>
    <p :class="b('text')">
      Предлагаем Вам взаимовыгодное сотрудничество по долгосрочной аренде
      коммерческих помещений в следующих регионах: Москва и Московская область,
      Санкт-Петербург и ЛО, Воронежская область, Тверская область, Калужская
      область, Новгородская область, Псковская область, Республика Карелия.
    </p>
    <div :class="b('section')">
      <h2 :class="b('subtitle')">{{ sectionsData.firstSection.title }}</h2>
      <div
        v-for="(item, key) in sectionsData.firstSection.data"
        :key="key"
        :class="b('row')"
      >
        {{ item }}
      </div>
    </div>
    <div :class="b('section')">
      <h2 :class="b('subtitle')">{{ sectionsData.secondSection.title }}</h2>
      <div
        v-for="(item, key) in sectionsData.secondSection.data"
        :key="key"
        :class="b('row')"
      >
        {{ item }}
      </div>
    </div>
    <h3 :class="b('finish-title')">Будем рады сотрудничеству с Вами!</h3>
    <p :class="b('finish-text')">
      Если у Вас есть предложение по аренде помещения, просим написать нам на
      адрес
      <a href="mailto:razvitie@366.ru">razvitie@366.ru</a>
    </p>
    <FormButton
      :class="b('submit-button')"
      :size="ButtonSize.MEDIUM"
      @click="openModal"
    >
      ПРЕДЛОЖИТЬ ПОМЕЩЕНИЕ
    </FormButton>
  </div>
  <VacationsInformationModal
    v-if="isModalOpened"
    :is-modal-opened="isModalOpened"
    @close-modal="closeModal"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import { VacationsInformationModal } from '@/pages/vacations/components/information-modal';

const isModalOpened = ref(false);

const sectionsData = {
  firstSection: {
    title: 'Наши конкурентные преимущества:',
    data: [
      'Надежный и стабильный бренд.',
      'Лидеры в регионах присутствия.',
      'Долгосрочное сотрудничество от 5 лет.',
      'Своевременные арендные платежи.',
      'Увеличиваем стоимость вашего помещения, производим ремонт.',
    ],
  },
  secondSection: {
    title: 'Требования к помещению:',
    data: [
      'Площадь от 40 до 80 кв.м.',
      'Первые этажи жилых комплексов и торговых центров, прикассовые зоны супермаркетов.',
      'Наличие витрин, отдельного входа, места для размещения рекламной вывески.',
      'Наличие мокрых точек, отопления и электричества 15 кВт.',
    ],
  },
};

function closeModal() {
  isModalOpened.value = false;
}

function openModal() {
  isModalOpened.value = true;
}
const { b } = useStyle('rent-widget');
</script>

<style scoped lang="scss">
$block: 'rent-widget';

.#{$block} {
  border: 1px solid color(grey-concrete);
  margin-bottom: 10px;
  padding: 15px 10px;

  @include small-desktop {
    padding: 20px;
    margin-bottom: 50px;
  }

  &__title {
    @include fontMedH3Little;
    margin: 0 0 10px;
    line-height: 30px;

    @include small-desktop {
      font-size: 28px;
      line-height: 30px;
    }

    @include desktop {
      font-size: 34px;
      margin: 0 0 20px;
    }
  }

  &__text {
    @include fontCapture;

    @include small-desktop {
      @include fontRegular15;
      line-height: 22px;
    }

    @include desktop {
      @include fontRegular;
      font-weight: normal;
    }
  }

  &__subtitle {
    @include fontH4;
    line-height: normal;
    margin: 15px 0 5px;

    @include desktop {
      @include fontMedH3;
      line-height: normal;
      margin: 20px 0 5px;
    }
  }

  &__row {
    @include fontCapture;

    @include small-desktop {
      @include fontRegular15;
      line-height: 22px;
    }

    @include desktop {
      @include fontRegular;
      font-weight: normal;
    }
    &::before {
      width: 5px;
      height: 5px;
      background: color(primary);
      content: ' ';
      display: inline-block;
      margin-right: 10px;
      margin-top: -3px;
      vertical-align: middle;
      border-radius: 50%;
    }
  }

  &__finish-title {
    @include fontBoldH5;
    margin: 35px 0 10px;

    @include desktop {
      margin: 40px 0 10px;
    }
  }

  &__finish-text {
    @include fontCapture;
    margin: 0 0 10px;

    @include small-desktop {
      @include fontRegular15;
      line-height: 22px;
    }

    @include desktop {
      @include fontRegular;
      font-weight: normal;
    }

    a {
      text-decoration: underline;
      color: #0563c1;
      font-size: 14px;
      line-height: 15px;
      font-weight: 700;
    }
  }
  &__submit-button {
    font-size: 16px !important;
    font-weight: 500 !important;
    padding: 11px 16px !important;
    border-radius: 8px;
    display: none;

    @include tablet {
      display: block;
    }
  }
}
</style>
