<template>
  <UiContainer>
    <div :class="b()">
      <PageHeaderBanner
        title="Корпоративным клиентам"
        text="Выгодные и удобные покупки для вашего бизнеса"
      >
        <template #default>
          <source
            :srcset="CorporateClientsHeaderBanner"
            :media="`(min-width: ${Media.smallTablet}px)`"
            type="image/png"
          />

          <img
            :src="CorporateClientsHeaderBannerMobile"
            alt="Корпоративным клиентам"
            draggable="false"
          />
        </template>
      </PageHeaderBanner>

      <section :class="b('section')">
        <div :class="b('section-header')">
          <h2 :class="b('section-title')">Напитки для любой задачи</h2>
          <p :class="b('section-subtitle', { services: true })">
            Выбирайте нашу продукцию для мероприятия любого масштаба, не
            беспокоясь о качестве
          </p>
        </div>
        <CorporateServices />
      </section>

      <section :class="b('section')">
        <h2 :class="b('section-title')">Что вас ждет</h2>
        <CorporateHelpGrid />
      </section>

      <section :class="b('section')">
        <div :class="b('section-header')">
          <h2 :class="b('section-title')">Как сделать покупку</h2>
          <p :class="b('section-subtitle')">
            Всего 3 простых шага — и ваш заказ будет оформлен. Быстро, удобно и
            без лишних сложностей!
          </p>
        </div>
        <UiStepsSection
          :list="stepList"
          :label-variant="StepLabelColors.SoftAmethyst"
        />
      </section>

      <section :class="b('section')">
        <h2 :class="b('section-title')">Корпоративные подарки до -40%</h2>
        <ProductsSlider :id="1" :products="products" />
      </section>

      <section :class="b('section')">
        <CorporateCategories />
      </section>

      <section :class="b('section')">
        <h2 :class="b('section-title')">Отзывы наших клиентов</h2>
        <FeedbacksSlider :id="2" :feedback-data="mockFeedbacks" />
      </section>

      <section :class="b('section')">
        <h2 :class="b('section-title')">Остались вопросы?</h2>
        <FaqBlock />
      </section>

      <CallForm :data="formData" />
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { Media } from '~/shared/lib/media.ts';
import CorporateClientsHeaderBanner from '~/assets/images/corporate-clients/header-banner.jpg';
import CorporateClientsHeaderBannerMobile from '~/assets/images/corporate-clients/header-banner-mobile.jpg';
import { PageHeaderBanner } from '~/features/page-header-banner';
import { UiContainer } from '~/shared/ui/blocks/container';
import { useStyle } from '~/shared/lib/style.ts';
import {
  type StepItemData,
  StepLabelColors,
  UiStepsSection,
} from '~/shared/ui/steps-section';
import Step1 from '~/assets/images/corporate-clients/step-1.png';
import Step2 from '~/assets/images/corporate-clients/step-2.png';
import Step3 from '~/assets/images/corporate-clients/step-3.png';
import CorporateServices from './components/services/component.vue';
import CorporateHelpGrid from './components/help-grid/component.vue';
import CorporateCategories from './components/categories/component.vue';
import { products } from '~/features/model.ts';
import { FaqBlock } from '~/features/faq-block';
import { ProductsSlider } from '~/features/slider/products-slider';
import { mockFeedbacks } from '~/pages/home/components/feedback-block/model.ts';
import { FeedbacksSlider } from '~/features/slider/feedbacks-slider';
import { CallForm, type CallFormData } from '~/features/call-form';

const stepList: StepItemData[] = [
  {
    number: 1,
    img: Step1,
    title: 'Добавьте товары в корзину',
    text: 'Более 50 000 позиций на все случаи жизни',
  },
  {
    number: 2,
    img: Step2,
    title: 'Выберите пункт «Купить как юр. лицо»',
    text: 'Укажите свои данные и оплатите заказ',
  },
  {
    number: 3,
    img: Step3,
    title: 'Ожидайте получение',
    text: 'Менеджер свяжется с вами, уточнить детали',
  },
];

const formData: CallFormData = {
  title: 'Заполните форму, чтобы получить консультацию',
  text: 'Оставьте заявку на консультацию, и наш менеджер свяжется с вами в течение 15 минут',
  successTitle: 'Спасибо, что выбираете нас!',
  successText:
    'Мы рады стать частью ваших счастливых моментов. Наш менеджер свяжется с вами в течение 15 минут.',
  fields: [
    {
      name: 'name',
      label: 'Имя*',
      placeholder: 'Введите имя',
    },
    {
      name: 'inn',
      label: 'ИНН или название организации*',
      placeholder: 'Введите ИНН или организацию',
    },
    {
      name: 'phone',
      label: 'Номер телефона*',
      placeholder: 'Введите телефон',
    },
    {
      name: 'email',
      label: 'Email*',
      placeholder: 'Введите email',
    },
  ],
};

const { b } = useStyle('corporate-page');
</script>

<style scoped lang="scss">
$block: corporate-page;

.#{$block} {
  display: flex;
  flex-direction: column;
  row-gap: 40px;
  margin-top: 14px;

  @include tablet {
    row-gap: 80px;
    margin-top: 22px;
  }

  &__section {
    display: flex;
    flex-direction: column;
    row-gap: 24px;

    @include tablet {
      row-gap: 28px;
    }
  }

  &__section-header {
    display: flex;
    flex-direction: column;
    row-gap: 16px;
  }

  &__section-title {
    @include font(h2);
  }

  &__section-subtitle {
    color: color(dark-grey);

    @include font(bodyMed);

    @include small-desktop {
      max-width: 545px;
    }
  }

  &__section-subtitle--services {
    @include small-desktop {
      max-width: 520px;
    }
  }
}
</style>
