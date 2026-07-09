<template>
  <div :class="b()">
    <UiContainer with-paddings>
      <div :class="b('block-wrapper')">
        <div :class="b('shop-content-block')">
          <div v-if="hasImages" :class="b('image-block-wrapper')">
            <template v-if="isOneImage">
              <img :src="mockImgShopBig" alt="image" />
            </template>

            <template v-else>
              <div :class="b('multiple-images')">
                <template v-if="isEqualOrMoreFourImages">
                  <div :class="b('multiple-images-cut-wrapper')">
                    <div :class="b('big-shop-image')" />
                  </div>

                  <ShopImagesLittleSlider
                    v-if="isEqualOrMoreFourImages"
                    :id="1"
                    @open-big-slider="isShowShopImageBigSlider = true"
                  />
                </template>
              </div>
            </template>
          </div>

          <div :class="b('shop-content-block-text')">
            <ShopInfoBlock
              :icon-name="'favourite'"
              :is-big-head-text="true"
              :class="b('desktop')"
            />

            <ShopInfoBlock
              :icon-name="'favourite'"
              :is-big-head-text="true"
              :class="b('mobile')"
            >
              <template #images>
                <div :class="b('mobile-shop-images-wrapper')">
                  <img
                    v-for="i in 5"
                    :key="i"
                    :src="mockImgShopBig"
                    alt="image"
                    style="height: 320px; border-radius: 16px"
                  />
                </div>
              </template>
            </ShopInfoBlock>

            <span :class="b('grey-line')" />

            <div :class="b('shop-road-block')">
              <span :class="b('primary-text')">Как добраться</span>

              <span>
                Есть 2 направления с которых можно доехать на личном транспорте:
              </span>

              <div :class="b('destinations')">
                <div v-for="i in 2" :key="i">
                  <span :class="b('primary-text')">
                    {{ i }}-ое направление:
                  </span>
                  Въезд со со стороны Проектируемого проезда № 4037, после
                  ветеринарной клиники налево на территорию строительного двора.
                </div>
              </div>
            </div>

            <span :class="b('secondary-text', { little: true })">
              Лицензия: 77РПА0017004 действует с 05.07.2024 до 04.07.2029 ООО
              «Прошянский коньячный завод», ИНН 5029113285, лицензия:
              50РПА0020372 от 16.04.2024 119435, МО, г. Пушкино, территория 33-й
              км автодороги М8 Холмогоры, строение 16/6, помещение 2
            </span>
          </div>
        </div>

        <div :class="b('feedback-content-block')">
          <div>
            <div :class="b('feedback-head-section')">
              <h1 :class="b('title')">
                Отзывы о магазине<span :class="b('count')">6</span>
              </h1>

              <UiSelect v-model="selectedValue" :options="selectOptions" />
            </div>

            <FeedbackCard
              v-for="i in 5"
              :key="i"
              :with-border-bottom="i !== 5 && true"
              :no-space-between="true"
              :class="b('feedback-card')"
            />
          </div>

          <UiSelect
            v-model="selectedValue"
            :options="selectOptions"
            :class="b('mobile')"
            :width="'100%'"
          />

          <FeedbackStats @make-feedback="isModalOpened = true" />

          <div :class="b('mobile')">
            <h1 :class="b('title')">
              Отзывы о магазине<span :class="b('count')">6</span>
            </h1>
          </div>
        </div>

        <div :class="b('image-map')">
          <div :class="b('map-filters')">
            <div :class="b('map-filters-item')">Соседние магазины</div>
          </div>
        </div>
      </div>

      <FaqBlock
        :name="'Вопросы и ответы'"
        :button-text="'Смотреть все ответы'"
      />

      <MobilePopupOptions v-if="isShowSortMobileOptions" :mock-options="true" />
    </UiContainer>

    <ModalDialog v-model:show="isModalOpened" max-width="500px">
      <template #content>
        <SendFeedback :is-without-image-upload="true" />
      </template>
    </ModalDialog>

    <ModalDialog
      v-model:show="selectCountryModalOpened"
      :view="ModalDialogViews.TERTIARY"
      max-width="715px"
    >
      <template #content> <SelectCountryModal /> </template>
    </ModalDialog>

    <ShopImagesBigSlider v-model="isShowShopImageBigSlider" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

import { UiContainer } from '~/shared/ui/blocks/container';
import { useStyle } from '~/shared/lib/style';
import { MobilePopupOptions } from '~/pages/product-catalog-category/components/mobile-popup-options';
import { FaqBlock } from '~/features/faq-block';
import { FeedbackCard } from '~/shared/ui/feedback-card';
import { FeedbackStats } from '~/features/feedback-stats';
import { UiSelect } from '~/shared/ui/ui-input/select';
import { SendFeedback } from '~/pages/product-id/components/send-feedback';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { SelectCountryModal } from '~/features/select-country-modal';
import { ShopInfoBlock } from '~/features/shop-info-block';
import { ShopImagesLittleSlider } from '~/pages/shop-id/components/shop-images-sliders/little-slider';
import { ShopImagesBigSlider } from '~/pages/shop-id/components/shop-images-sliders/big-slider';
import mockImgShopBig from '@/assets/images/shopinfo/shop-info-big-img.png';

const isModalOpened = ref(false);
const isShowShopImageBigSlider = ref(false);

const isShowSortMobileOptions = false;
const hasImages = true;
const isOneImage = false;
const isEqualOrMoreFourImages = true;

const selectOptions = [
  { label: 'С высокой оценкой', value: '1' },
  { label: 'С высокой оценкой1', value: '2' },
  { label: 'С высокой оценкой2', value: '3' },
];

const selectedValue = ref('');
const selectCountryModalOpened = ref(true);

const { b } = useStyle('shop-info');
</script>

<style scoped lang="scss">
$block: 'shop-info';

.#{$block} {
  &__block-wrapper {
    display: flex;
    flex-direction: column;
    gap: 40px;

    @include tablet {
      gap: 60px;
    }
  }

  &__shop-content-block {
    display: flex;
    gap: 40px;
    justify-content: space-between;
  }

  &__image-block-wrapper {
    width: 100%;
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__multiple-images {
    display: flex;
    flex-direction: column;
    max-width: 680px;
    gap: 8px;
  }

  &__multiple-images-cut-wrapper {
    display: flex;
    flex-direction: column;
    max-width: 672px;
    overflow: hidden;
  }

  &__big-shop-image {
    border-radius: 16px;
    display: flex;
    height: 500px;
    width: 100%;
    background: url('@/assets/images/shopinfo/shop-info-big-img.png');
  }

  &__shop-content-block-text {
    display: flex;
    flex-direction: column;
    gap: 24px;
    max-width: -webkit-fill-available;

    @include tablet {
      max-width: 600px;
    }
  }

  &__shop-road-block {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__primary-text {
    color: color('text-pr');
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */
  }

  &__secondary-text {
    color: color('dark-grey');
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;

    &--little {
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 130%; /* 18.2px */
    }
  }

  &__destinations {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__feedback-content-block {
    display: flex;
    justify-content: space-between;
    gap: 24px;
    flex-direction: column-reverse;

    @include tablet {
      flex-direction: row;
      gap: 40px;
    }
  }

  &__feedback-head-section {
    justify-content: space-between;
    align-items: center;
    display: none;

    @include tablet {
      display: flex;
    }
  }

  &__feedback-card {
    margin-bottom: 16px;
  }

  &__title {
    position: relative;
    color: color(dark-violet);
    width: fit-content;

    @include tablet {
      margin-bottom: 28px;
    }
  }

  &__mobile {
    @include tablet {
      display: none;
    }
  }

  &__mobile-shop-images-wrapper {
    overflow: auto;
    display: flex;
    max-width: 100%;
    gap: 10px;
    margin: 20px 0;
  }

  &__count {
    position: absolute;
    top: 0;
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;
    letter-spacing: 0.16px;

    @include tablet {
      font-size: 16px;
      font-weight: 400;
      line-height: 140%;
    }
  }

  &__image-map {
    width: 100%;
    height: 500px;
    background-image: url('@/assets/images/mock-map-example-horizontal.png');
    background-position: center;
    border-radius: 16px;
    background-size: cover;

    @include tablet {
      background-size: 100%;
    }
  }

  &__map-filters {
    display: flex;
    gap: 8px;
    padding-top: 10px;
    padding-left: 10px;
  }

  &__map-filters-item {
    padding: 8px 12px;
    border-radius: 8px;
    background: color(white);
    box-shadow: 0 4px 13px 2px rgba(62, 0, 137, 0.11);
    color: color(amethyst-purple);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    cursor: pointer;
  }

  &__grey-line {
    display: none;
    background-color: color('grey-line');
    height: 1px;
    width: 100%;

    @include tablet {
      display: block;
    }
  }

  &__desktop {
    display: none;

    @include tablet {
      display: block;
    }
  }
}
</style>
