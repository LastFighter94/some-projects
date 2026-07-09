<template>
  <UiContainer>
    <div :class="b()">
      <PageHeaderBanner
        title="Станьте партнёром WineStreet"
        text="Доступ к тысячам клиентов, маркетинговая поддержка и надёжное партнёрство. Присоединяйтесь к нашей винной платформе!"
      >
        <template #action>
          <UiButton
            name="Стать партнером"
            :color="BtnColors.GhostLavender"
            :size="BtnSizes.ExpendsWithHeight"
            :class="b('header-button')"
          />
        </template>
        <template #default>
          <source
            :srcset="PartnerHeaderBanner"
            :media="`(min-width: ${Media.smallTablet}px)`"
            type="image/png"
          />

          <img
            :src="PartnerHeaderBannerMobile"
            alt="Станьте партнёром WineStreet"
            draggable="false"
          />
        </template>
      </PageHeaderBanner>

      <section :class="b('section')">
        <h2 :class="b('section-title', { benefit: true })">Преимущества</h2>
        <UiBenefits :list="benefitList" />
      </section>

      <section :class="b('section')">
        <h2 :class="b('section-title')">
          Мы работаем с любыми категориями алкоголя
        </h2>
        <MainCatalogGrid :items="catalogItemsData" />
      </section>

      <section :class="b('section')">
        <div :class="b('section-header')">
          <h2 :class="b('section-title')">
            Как начать сотрудничество с WineStreet?
          </h2>
          <p :class="b('section-subtitle')">
            Всего несколько простых шагов — и ваш бизнес начнёт расти вместе с
            нами!
          </p>
        </div>
        <UiStepsSection :list="stepList" />
      </section>

      <CallForm :data="formData" />

      <section :class="b('section')">
        <MapSection :markers="serverData || []" />
      </section>

      <section :class="b('section')">
        <h2 :class="b('section-title')">Розничные магазины</h2>
        <CompanySlider :id="1" :slides="duplicateRetailStoreSlides" />
      </section>

      <section :class="b('section')">
        <h2 :class="b('section-title')">Поставщики</h2>
        <CompanySlider :id="2" :slides="duplicateSupplierSlides" />
      </section>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { useAsyncData } from 'nuxt/app';
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { UiContainer } from '~/shared/ui/blocks/container';
import { PageHeaderBanner } from '~/features/page-header-banner';
import { UiButton } from '~/shared/ui/ui-button/button';
import PartnerHeaderBanner from '~/assets/images/partners/header-banner.png';
import PartnerHeaderBannerMobile from '~/assets/images/partners/header-banner-mobile.png';
import PartnerStep1 from '~/assets/images/partners/step-1.jpg';
import PartnerStep2 from '~/assets/images/partners/step-2.jpg';
import PartnerStep3 from '~/assets/images/partners/step-3.jpg';
import { Media } from '~/shared/lib/media.ts';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiBenefits, type BenefitItemData } from '~/shared/ui/benefits';
import { MainCatalogGrid } from '~/features/main-catalog-grid';
import { catalogItemsData } from '~/pages/home/model.ts';
import SvgPartnerBenefitDoc from '~/shared/ui/svg/etc/SvgPartnerBenefitDoc.vue';
import SvgPartnerBenefitMembers from '~/shared/ui/svg/etc/SvgPartnerBenefitMembers.vue';
import SvgPartnerBenefitGuard from '~/shared/ui/svg/etc/SvgPartnerBenefitGuard.vue';
import SvgPartnerBenefitAlcohol from '~/shared/ui/svg/etc/SvgPartnerBenefitAlcohol.vue';
import { UiStepsSection, type StepItemData } from '~/shared/ui/steps-section';
import { CallForm, type CallFormData } from '~/features/call-form';
import { MapSection } from '~/features/map-section';
import type { ILocalStore } from '~/entities/stores/model';
import { storesApi } from '~/entities/stores';
import { mapLocalStoresToStoreData } from '~/entities/stores/model/mappers.ts';
import { CompanySlider } from '~/features/slider/company-slider';
import type { CompanySliderData } from '~/features/slider/company-slider/model.ts';
import RetailStoreSeventhContinent from '~/assets/images/partners/retail-stores/seventh-continent.png';
import RetailStoreDiksi from '~/assets/images/partners/retail-stores/diksi.png';
import RetailStoreOkey from '~/assets/images/partners/retail-stores/okey.png';
import RetailStoreBilla from '~/assets/images/partners/retail-stores/billa.png';
import RetailStoreMetro from '~/assets/images/partners/retail-stores/metro.png';
import SupplierVinprom from '~/assets/images/partners/suppliers/vinprom.png';
import SupplierAbray from '~/assets/images/partners/suppliers/abray.png';
import SupplierWine from '~/assets/images/partners/suppliers/wine.png';
import SupplierAlvisa from '~/assets/images/partners/suppliers/alvisa.png';
import SupplierSaran from '~/assets/images/partners/suppliers/saran.png';

const benefitList: BenefitItemData[] = [
  {
    svgComponent: SvgPartnerBenefitDoc,
    title: 'Гибкие условия сотрудничества',
    text: 'Индивидуальные предложения и условия для каждой категории партнёров',
  },
  {
    svgComponent: SvgPartnerBenefitMembers,
    title: 'Гибкие условия сотрудничества',
    text: 'Индивидуальные предложения и условия для каждой категории партнёров',
  },
  {
    svgComponent: SvgPartnerBenefitGuard,
    title: 'Гибкие условия сотрудничества',
    text: 'Индивидуальные предложения и условия для каждой категории партнёров',
  },
  {
    svgComponent: SvgPartnerBenefitAlcohol,
    title: 'Гибкие условия сотрудничества',
    text: 'Индивидуальные предложения и условия для каждой категории партнёров',
  },
];

const stepList: StepItemData[] = [
  {
    number: 1,
    img: PartnerStep1,
    title: 'Оставьте заявку',
    text: 'Заполните форму на сайте — это займёт не больше 5 минут',
  },
  {
    number: 2,
    img: PartnerStep2,
    title: 'Заключите договор',
    text: 'Закрепим наше партнёрство официально, чтобы сразу начать работу',
  },
  {
    number: 3,
    img: PartnerStep3,
    title: 'Продавайте и получайте прибыль',
    text: 'Ваши товары увидят тысячи покупателей, а мы обеспечим стабильный поток заказов',
  },
];

const formData: CallFormData = {
  title: 'Станьте нашим партнером',
  text: 'Получите доступ к эксклюзивным предложениям и выгодным условиям сотрудничества',
  successTitle: 'Спасибо за обращение!',
  successText:
    'Ваша заявка успешно отправлена. Мы свяжемся с вами в течение 2-х рабочих дней для уточнения деталей сотрудничества',
  tabs: [
    { id: 'supplier', label: 'Поставщик' },
    { id: 'store', label: 'Владелец магазина' },
  ],
  fields: [
    {
      name: 'name',
      label: 'Имя*',
      placeholder: 'Введите имя',
    },
    {
      name: 'phone',
      label: 'Номер телефона*',
      placeholder: 'Введите телефон',
    },
  ],
};

const retailStoreSlides: CompanySliderData[] = [
  {
    img: RetailStoreSeventhContinent,
    title: 'Сеть супермаркетов «Седьмой континент»',
  },
  {
    img: RetailStoreDiksi,
    title: 'Дикси',
  },
  {
    img: RetailStoreOkey,
    title: 'Сеть супермаркетов «О’Кей»',
  },
  {
    img: RetailStoreBilla,
    title: 'Сеть супермаркетов «BILLA»',
  },
  {
    img: RetailStoreMetro,
    title: 'Metro Cash&Carry',
  },
];

const supplierSlides: CompanySliderData[] = [
  {
    img: SupplierVinprom,
    title: 'Винпром',
  },
  {
    img: SupplierAbray,
    title: 'Абрау Дюрсо',
  },
  {
    img: SupplierWine,
    title: 'Игристые вина',
  },
  {
    img: SupplierAlvisa,
    title: 'ТД «Алвиса»',
  },
  {
    img: SupplierSaran,
    title: 'ЛВЗ «Саранский»',
  },
];

const duplicateRetailStoreSlides: CompanySliderData[] = [
  ...retailStoreSlides,
  ...retailStoreSlides,
];

const duplicateSupplierSlides: CompanySliderData[] = [
  ...supplierSlides,
  ...supplierSlides,
];

const { data } = await useAsyncData<ILocalStore[]>('getStores', () =>
  storesApi.getStores(),
);

const serverData = computed(() => mapLocalStoresToStoreData(data.value));

const { b } = useStyle('partner-page');
</script>

<style scoped lang="scss">
$block: partner-page;

.#{$block} {
  display: flex;
  flex-direction: column;
  row-gap: 40px;
  margin-top: 14px;

  @include tablet {
    row-gap: 80px;
    margin-top: 22px;
  }

  &__header-button {
    margin-top: 24px;

    @include small-tablet {
      max-width: 195px;
    }
  }

  &__section {
    display: flex;
    flex-direction: column;
    row-gap: 20px;

    @include tablet {
      row-gap: 24px;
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

  &__section-title--benefit {
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__section-subtitle {
    color: color(dark-grey);

    @include font(bodyMed);
  }
}
</style>
