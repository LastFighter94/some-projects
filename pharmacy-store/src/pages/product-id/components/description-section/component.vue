<template>
  <div id="product-instructions" class="description-section">
    <div :class="b(true)">
      <div :class="b('header')">
        <UiTab
          v-if="!withoutTabs"
          :class="b('tab')"
          :variant="
            isGzTheme
              ? TabVariants.BORDER_BOTTOM
              : TabVariants.BORDER_BOTTOM_PADDING
          "
          :options="tabOptions"
          @on-toggle-item="onToggleTabItem"
        />
        <FormButton
          v-if="false"
          :class="b('report')"
          :style-type="ButtonStyle.SECONDARY"
        >
          {{ $t('product.detailedPage.report') }}
        </FormButton>
      </div>
      <template v-if="data && data.all">
        <div :id="adContainerMobileId" :class="b('ya-container-mobile')" />

        <UiAccordion
          v-if="data.groups.specification.length"
          :class="b('accordion')"
          no-collapse-on-desktop
        >
          <template #header>
            {{ $t('product.detailedPage.description.section.specification') }}
          </template>
          <ul :class="b('list')">
            <li
              v-for="(attribute, i) in data.groups.specification"
              :key="attribute.label + i"
              :class="b('list-item')"
            >
              <span :class="b('list-wrap')">
                <span :class="b('list-label')">
                  {{
                    ThemeAttrsLabels[theme as THEME][attribute.code] ||
                    attribute.label
                  }}
                </span>
                <span :class="b('list-line')" />
              </span>
              <span :class="b('list-value')">
                {{
                  attribute.code === ProductAttributeId.ON_PRESCRIPTION
                    ? attribute.value === prescriptions.YES
                      ? $t('product.attrs.onPrescription')
                      : $t('product.attrs.withoutPrescription')
                    : attribute.value
                }}
              </span>
            </li>
          </ul>
        </UiAccordion>
        <UiAccordion
          no-collapse-on-desktop
          itemprop="description"
          :class="[b('accordion'), b('info-section')]"
        >
          <div :id="adContainerId1" :class="b('ya-container')" />
          <template #header>
            {{ $t('product.detailedPage.description.section.info') }}
          </template>
          <div
            v-if="data.groups.instruction.length"
            id="description-1"
            :class="b('instruction-section')"
          >
            <h2 :class="b('h3')">
              {{ $t('product.detailedPage.description.section.instruction') }}
            </h2>
            <DescriptionText
              v-if="info"
              :attribute="{
                label: $t('product.detailedPage.description.section.pageInfo'),
                value: info,
                code: ProductAttributeId.CONCERNS,
              }"
            />
            <DescriptionText
              v-for="(attribute, i) in data.groups.instruction"
              :key="attribute.label + i"
              :attribute="attribute"
            />
          </div>
          <div :id="adContainerId2" :class="b('ya-container')" />
          <div v-if="data" :class="b('description-text')">
            <DescriptionText
              id="description-3"
              :attribute="data.all[ProductAttributeId.FARM_EFFECT]"
            />
            <DescriptionText
              :attribute="data.all[ProductAttributeId.PHARMACOKINETICS]"
            />
            <DescriptionText
              :attribute="data.all[ProductAttributeId.READINGS]"
            />
            <DescriptionText
              id="description-4"
              :attribute="data.all[ProductAttributeId.CONTRAINDICATIONS]"
            />
            <DescriptionText
              :attribute="data.all[ProductAttributeId.PREGNANCY]"
            />
            <DescriptionDataBlock
              v-if="isDefaultTheme"
              :attributes="data.groups.warnings"
            />
            <DescriptionText
              :attribute="data.all[ProductAttributeId.APPLICATIONS]"
            />
            <DescriptionText
              :attribute="data.all[ProductAttributeId.SIDE_EFFECTS]"
            />
            <DescriptionText
              :attribute="data.all[ProductAttributeId.OVERDOSE]"
            />
            <DescriptionText
              :attribute="
                data.all[ProductAttributeId.INTERACTION_WITH_OTHER_DRUGS]
              "
            />
            <DescriptionText
              id="description-5"
              :attribute="data.all[ProductAttributeId.SPECIAL_NOTES]"
            />
            <DescriptionText
              v-if="isGzTheme"
              :attribute="data.all[ProductAttributeId.SHELF_LIFE_AFTER_OPENING]"
            />
            <DescriptionText
              v-if="isGzTheme"
              :attribute="data.all[ProductAttributeId.STORAGE]"
            />
          </div>
          <DescriptionSources :class="b('sources-section')" variant="product" />
        </UiAccordion>
      </template>

      <DescriptionCertificates
        v-if="certificates.length"
        id="description-6"
        :images="certificates"
        @open-certificate="openImage"
      />
      <!--      <DescriptionDelivery />-->
      <DescriptionHelpfulInformation
        v-if="!isGzTheme"
        :data="usefulInfo"
        :product-title="shortProduct?.title"
        :active-ingredient="activeIngredient"
        :osp-breadcrumb="ospBreadcrumb"
        :selected-price="shortProduct?.price"
        :short-title="shortTitle"
      />
      <!--      <DescriptionQuestionAnswer-->
      <!--        v-if="isGzTheme && shortProduct"-->
      <!--        :min-price="shortProduct.minPrice"-->
      <!--        :product-name="shortProduct.title"-->
      <!--        :manufacturer="shortProduct.attributes.manufacturer?.value"-->
      <!--      />-->
      <DescriptionMoreAbout />
      <DescriptionBadge />
      <DescriptionProperties :data="seoFacets" />
    </div>
    <DescriptionRightBlock
      v-if="!isGzTheme && shortProduct"
      :product="shortProduct"
      :bonuses="bonuses"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRuntimeConfig } from 'nuxt/app';
import { TabOptionsType, TabVariants, UiTab } from '@/shared/ui/tab';
import { DescriptionRightBlock } from '../description-right-block';
import { DescriptionCertificates } from '../description-certificates';
import { DescriptionDelivery } from '../description-delivery';
import { DescriptionHelpfulInformation } from '../description-helpful-information';
import { DescriptionQuestionAnswer } from '../description-question-answer';
import { DescriptionMoreAbout } from '../description-more-about';
import { DescriptionProperties } from '../description-properties';
import { DescriptionText } from '../description-text';
import { DescriptionDataBlock } from '../description-data-block';
import { useStyle } from '@/shared/lib/style';
import { ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { UiAccordion } from '@/shared/ui/accordion';
import { ShortProductCard } from '../../model';
import {
  FileDto,
  DescriptionBadge,
  DescriptionSources,
  ProductIdPageAttribute,
  ProductAttributeId,
  UsefulInfoSectionProduct,
  ProductActiveIngredientLink,
  ProductSeoFacet,
  prescriptions,
  BreadcrumbFromServer,
  ThemeAttrsLabels,
} from '@/entities/product';
import {
  DescriptionSectionEventNames,
  DescriptionSectionEvents,
} from './model.ts';
import { THEME } from '@/shared/lib/theme';
import { sendYandexAdEvent } from '@/utils/sendYandexAdEvent';
import { useHasAnalugesData } from '@/pages/product-id/composables/use-related-products';

const {
  public: { isGzTheme, isDefaultTheme, theme },
} = useRuntimeConfig();

const props = defineProps({
  data: {
    type: Object as PropType<ProductIdPageAttribute | null>,
    default: () => null,
  },
  info: {
    type: String,
    default: '',
  },
  shortProduct: {
    type: Object as PropType<ShortProductCard | null>,
    default: () => null,
  },
  shortTitle: {
    type: String,
    default: '',
  },
  certificates: {
    type: Array as PropType<FileDto[]>,
    default: () => [],
  },
  usefulInfo: {
    type: Object as PropType<UsefulInfoSectionProduct | null>,
    default: () => null,
  },
  activeIngredient: {
    type: Object as PropType<ProductActiveIngredientLink | null>,
    default: () => null,
  },
  ospBreadcrumb: {
    type: Object as PropType<BreadcrumbFromServer | null>,
    default: () => null,
  },
  seoFacets: {
    type: Array as PropType<ProductSeoFacet[]>,
    default: () => [],
  },
  barcodes: {
    type: Array as PropType<string[]>,
    default: () => [],
  },
  withoutTabs: {
    type: Boolean,
    default: false,
  },
  bonuses: {
    type: Number,
    default: 0,
  },
});
const emit = defineEmits<DescriptionSectionEvents>();

const { t } = useI18n();
const hasAnalugesData = useHasAnalugesData();

const adContainerId1 = isDefaultTheme
  ? 'adfox_175579952351436156'
  : 'adfox_17558015763236156';

const adContainerId2 = isDefaultTheme
  ? 'adfox_175579952492866156'
  : 'adfox_175580157817316156';

const adContainerMobileId = isDefaultTheme
  ? 'adfox_175579952579396156'
  : 'adfox_175580157932476156';

const ads1P1 = isDefaultTheme ? 'djurf' : 'djurp';
const ads2P1 = isDefaultTheme ? 'djurg' : 'djurp';
const adsMobileP1 = isDefaultTheme ? 'djuri' : 'djuro';

const tabOptions = computed<TabOptionsType[]>(() => {
  const tabs = [];

  if (props.data) {
    const farmEffect = props.data.all[ProductAttributeId.FARM_EFFECT];
    const contraindication =
      props.data.all[ProductAttributeId.CONTRAINDICATIONS];
    const specialNote = props.data.all[ProductAttributeId.SPECIAL_NOTES];

    if (props.data.groups.specification.length) {
      tabs.unshift({
        id: 1,
        value: t('product.detailedPage.description.tab.specification'),
      });
    }
    if (farmEffect) {
      tabs.push({
        id: 3,
        value: farmEffect.label,
      });
    }
    if (contraindication) {
      tabs.push({
        id: 4,
        value: contraindication.label,
      });
    }
    if (specialNote) {
      tabs.push({
        id: 5,
        value: specialNote.label,
      });
    }
    if (props.certificates && props.certificates.length) {
      tabs.push({
        id: 6,
        value: t('common.certificate'),
      });
    }
  }

  return tabs;
});
const onToggleTabItem = (tab: TabOptionsType) => {
  const id = `description-${tab.id}`;
  const section = document.getElementById(id);

  if (section) {
    const offset = 145;

    window.scrollTo({
      behavior: 'smooth',
      top: section.getBoundingClientRect().top + window.scrollY - offset,
    });
  }
};
const openImage = (index: number) => {
  emit(DescriptionSectionEventNames.OPEN_CERTIFICATE, index);
};

onMounted(() => {
  sendYandexAdEvent({
    adsP1: ads1P1,
    containerId: adContainerId1,
    puid1: !hasAnalugesData.value && 'true',
  });

  sendYandexAdEvent({
    adsP1: ads2P1,
    containerId: adContainerId2,
    puid1: !hasAnalugesData.value && 'true',
  });

  sendYandexAdEvent({
    adsP1: adsMobileP1,
    containerId: adContainerMobileId,
    puid1: !hasAnalugesData.value && 'true',
  });
});

const { b } = useStyle('product-description');
</script>

<style scoped lang="scss">
$block: product-description;

.description-section {
  display: flex;
  gap: 12px;
}

.#{$block}--device--desktop.#{$block}--theme--366 {
  flex-grow: 1;
}

.#{$block} {
  :deep(.ui-accordion__body) {
    @include tablet {
      padding: 0;
    }
  }

  &__description-text {
    padding-bottom: 10px;

    @include tablet {
      padding: 0;
    }
  }

  &__info-section {
    :deep(.ui-accordion__header) {
      @include tablet {
        display: none;
      }
    }
  }

  &__sources-section {
    padding-bottom: 10px;

    @include tablet {
      margin-bottom: 10px;
      display: block;
      padding: 0;
    }
  }

  &__accordion {
    max-width: 100%;
  }

  &__list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  &__list-item {
    display: grid;
    margin-bottom: 16px;
  }

  &__list-wrap {
    display: flex;
    color: color(grey-dim);
  }

  &__list-value {
    word-break: break-word;
  }

  &__list-value-link {
    color: color('primary');
    text-decoration: none;

    @include hover {
      color: color('secondary');
    }
  }

  &__ya-container {
    margin: 12px 0;
    display: none;

    @include tablet {
      display: block;
    }

    &:empty {
      display: none;
    }
  }

  &__ya-container-mobile {
    margin: 12px 0;

    @include tablet {
      display: none;
    }

    &:empty {
      display: none;
    }
  }
}

.#{$block}--theme--gz {
  width: 100%;

  @include tablet {
    padding: 8px 24px 28px;
    border: 1px solid color(grey-whisper);
  }

  :deep(.#{$block}__accordion .ui-accordion__header) {
    @include fontBoldRegular;
    padding: 12px 16px;

    @include tablet {
      padding: 8px 0;
    }
  }

  :deep(.ui-accordion__header) {
    @include tablet {
      font-size: 24px !important;
      font-weight: 500 !important;
      line-height: 36px !important;
    }
  }

  .#{$block} {
    &__header {
      display: none;
      @include tablet {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 18px;
        margin-bottom: 24px;
      }
    }

    &__tab {
      overflow-x: auto;
    }

    &__report {
      flex-shrink: 0;
    }

    &__accordion {
      border-top: 1px solid color(grey-whisper);

      @include tablet {
        border: none;
      }

      &:last-child {
        border-bottom: 1px solid color(grey-whisper);

        @include tablet {
          border: none;
        }
      }
    }

    &__h3 {
      font-size: 20px;
      display: block;
      margin: 8px 0;

      @include tablet {
        @include fontMedH3;
      }
    }

    &__h4 {
      @include fontBoldRegular;
      display: block;
      margin: 8px 0;
    }

    &__text {
      @include fontRegular;
      margin-bottom: 10px;
    }

    &__list-item {
      grid-template-columns: repeat(2, 1fr);
      column-gap: 16px;

      @include small-tablet {
        grid-template-columns: 200px 1fr;
      }
    }
  }
}

.#{$block}--theme--366 {
  background-color: color(white-light);
  overflow-x: hidden;

  @include tablet {
    padding: 40px;
    border-radius: 16px;
  }

  :deep(.ui-accordion__header) {
    @include tablet {
      padding: 24px 0;
      font-size: 28px !important;
      font-weight: 700 !important;
      line-height: 36px !important;
    }
  }

  .#{$block} {
    &__h3 {
      @include fontH2;
      display: block;
      margin: 24px 0;
    }

    &__h4 {
      @include fontBoldRegular;
      display: block;
    }

    &__text {
      @include fontRegular;
      margin-bottom: 24px;
    }

    &__list-item {
      grid-template-columns: repeat(2, 1fr);
      column-gap: 16px;

      @include small-tablet {
        align-items: center;
        column-gap: 0;
      }
    }

    &__list-label {
      flex-shrink: 1;

      @include small-tablet {
        flex-shrink: 0;
      }
    }

    &__list-line {
      display: none;
      width: 100%;
      margin: 0 8px;
      border-bottom: 1px dotted color(mine-shaft, 0.5);

      @include small-tablet {
        display: block;
      }
    }
  }
}
</style>
