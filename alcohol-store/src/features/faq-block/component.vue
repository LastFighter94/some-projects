<template>
  <div :class="b()">
    <MainTopSection v-if="name" :name="name" :button-text="buttonText" />

    <div :class="b('desktop')">
      <div :class="b('questions')">
        <div
          v-for="(question, index) in questions"
          :key="index"
          :class="b('question', { active: question.id === openId })"
          @click="openQuestion(question.id)"
        >
          {{ question.questionText }}

          <SvgIcon
            :class="b('icon')"
            :name="question.id === openId ? 'svgMinus' : 'svgPlus'"
          />
        </div>
      </div>

      <div :class="b('answer')">
        <h3>{{ currentQuestion?.questionText }}</h3>

        {{ currentQuestion?.answer }}
      </div>
    </div>

    <div :class="b('mobile')">
      <FaqAccordion
        v-for="question in questions"
        :key="question.id"
        :question-data-item="question"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { MainTopSection } from '~/pages/home/components/main-top-section';
import { SvgIcon } from '~/shared/ui/svg';
import type { IQuestionData } from '~/pages/home/components/model.ts';
import { FaqAccordion } from '~/pages/home/components/faq-accordion';

const { b } = useStyle('faq-block');

const questions = ref<IQuestionData[]>([
  {
    id: 1,
    questionText: 'Как оформить заказ?',
    answer:
      'Магазин «WineStreet» предлагает широкий выбор алкоголя на все случаи жизни. Откройте для себя коллекционные напитки, дополните ужин изысканными вкусами, порадуйте друзей вкусными подарками и тёплой атмосферой праздника.',
  },
  {
    id: 2,
    questionText: 'Как получить заказ?',
    answer:
      'Да, мы осуществляем доставку алкоголя по Москве и некоторым другим городам. Сроки и стоимость доставки зависят от региона и суммы заказа. Подробнее можно узнать в разделе “Доставка” на нашем сайте.',
  },
  {
    id: 3,
    questionText: 'По каким причинам продавец может отказать в выдаче заказа?',
    answer:
      'Согласно законодательству РФ, продажа алкогольной продукции ограничена по времени — после 22:00 купить алкоголь нельзя. Мы строго соблюдаем эти нормы.',
  },
  {
    id: 4,
    questionText: 'Вы доставляете на дом?',
    answer:
      'Да, мы предлагаем скидки постоянным клиентам и специальные предложения по накопительным картам. Вы можете оформить клубную карту и получать бонусы за покупки.',
  },
  {
    id: 5,
    questionText: 'У вас есть сертифицированная продукция?',
    answer:
      'Информация об открытии новых магазинов публикуется на нашем официальном сайте и в социальных сетях. Подпишитесь на наши обновления, чтобы не пропустить важные новости.',
  },
  {
    id: 6,
    questionText: 'Как сделать возврат товара?',
    answer:
      'Информация об открытии новых магазинов публикуется на нашем официальном сайте и в социальных сетях. Подпишитесь на наши обновления, чтобы не пропустить важные новости.',
  },
]);

const openQuestion = (id: number): void => {
  openId.value = id;
};

const openId = ref<number>(1);

const currentQuestion = computed((): IQuestionData => {
  return (
    questions.value.find((i) => i.id === openId.value) ?? questions.value[0]
  );
});

defineProps<{
  name?: string;
  buttonText?: string;
}>();
</script>

<style lang="scss">
$block: 'faq-block';

.#{$block} {
  display: flex;
  flex-direction: column;
  font-family: Manrope, serif;

  &__desktop {
    display: none;

    @include tablet {
      display: flex;
      gap: 20px;
    }
  }

  &__questions {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__question {
    display: flex;
    padding: 16px 20px;
    justify-content: space-between;
    align-items: center;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%;
    background-color: color('light-grey');
    color: color('text-pr');
    border-radius: 16px;

    &--active {
      background-color: color('grey-tab');
      color: color('white');
    }

    @include tablet {
      width: 465px;
    }

    @include small-desktop {
      width: 585px;
      font-size: 16px;
    }

    @include desktop {
      width: 685px;
      font-size: 18px;
    }
  }

  &__icon {
    width: 24px;
    height: 24px;
  }

  &__answer {
    display: flex;
    flex-direction: column;
    gap: 12px;
    background-color: color('light-grey');
    padding: 20px 24px;
    border-radius: 16px;
    height: fit-content;

    > h3 {
      color: color('text-pr');
      font-size: 20px;
      font-style: normal;
      font-weight: 600;
      line-height: 130%; /* 26px */
    }

    color: color('dark-grey');
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;

    @include desktop {
      font-size: 16px;
    }
  }

  &__mobile {
    display: block;

    @include tablet {
      display: none;
    }
  }
}
</style>
