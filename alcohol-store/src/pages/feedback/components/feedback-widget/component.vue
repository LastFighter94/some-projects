<template>
  <UiContainer>
    <div :class="b()">
      <ButtonLink
        :class="b('go-back-button')"
        name="Вернуться к товару"
        :icon-position="IconPositions.Left"
        icon="arrowLeft"
        @click="goToProductPage"
      />

      <FeedbackProductInfo />

      <div :class="b('wrapper')">
        <HeaderProductLine />

        <h1 :class="b('title-mobile')">
          Отзывы покупателей<span :class="b('count')">{{
            feedbackGallery.length
          }}</span>
        </h1>

        <div :class="b('feedbacks')">
          <div :class="b('left')">
            <div :class="b('left-top')">
              <h1 :class="b('title')">
                Отзывы покупателей
                <span :class="b('count')">
                  {{ feedbackGallery.length }}
                </span>
              </h1>
              <UiSelect v-model="selectedValue" :options="selectOptions" />
            </div>
            <div :class="b('comments-block')">
              <ProductFeedbackCommentSlide
                v-for="item in visibleInfo"
                :id="item.id"
                :key="item.id"
                :item="item"
                is-feedback-page
              />
            </div>
            <div :class="b('button-container')">
              <UiButton
                v-if="feedbackGallery.length > 10"
                :class="b('feedback-button')"
                :size="BtnSizes.VerySlim"
                :color="BtnColors.GhostLavender"
                :name="showAll ? 'Скрыть' : 'Показать еще'"
                @click="toggleShowAll"
              />
            </div>
          </div>

          <FeedbackStats />
        </div>
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { navigateTo } from 'nuxt/app';

import { UiContainer } from '~/shared/ui/blocks/container';
import { FeedbackProductInfo } from '~/pages/feedback/components/product-info';
import { ButtonLink } from '~/shared/ui/ui-button/button-link';
import { HeaderProductLine } from '~/features/header/product-line';
import { IconPositions } from '~/shared/ui/ui-button/button-link/model.ts';
import { UiSelect } from '~/shared/ui/ui-input/select';
import { FeedbackStats } from '~/features/feedback-stats';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { ProductFeedbackCommentSlide } from '~/pages/product-id/components/comment-slide';
import { feedbackGallery } from '~/pages/product-id/components/customer-reviews/feedback-block/model';
import { useStyle } from '~/shared/lib/style';

const selectOptions = [
  { label: 'С высокой оценкой', value: '1' },
  { label: 'С высокой оценкой1', value: '2' },
  { label: 'С высокой оценкой2', value: '3' },
];

const selectedValue = ref('');
const showAll = ref(false);
const initialVisibleCount = 10;

const visibleInfo = computed(() =>
  showAll.value
    ? feedbackGallery
    : feedbackGallery.slice(0, initialVisibleCount),
);

function toggleShowAll() {
  showAll.value = !showAll.value;
}

const goToProductPage = () => {
  return navigateTo({ name: 'product-id' });
};

const { b } = useStyle('feedback');
</script>

<style scoped lang="scss">
$block: 'feedback';

.#{$block} {
  &__breadcrumbs {
    margin-top: 20px;

    @include tablet {
      margin-top: 32px;
    }
  }

  &__go-back-button {
    margin-top: 14px;

    @include tablet {
      margin-top: 22px;
    }
  }

  &__feedbacks {
    display: flex;
    flex-direction: column-reverse;

    @include tablet {
      flex-direction: row;
      justify-content: space-between;
      gap: 40px;
      margin-top: 40px;
    }
  }

  &__title,
  &__title-mobile {
    position: relative;
    color: color(dark-violet);
  }

  &__title-mobile {
    margin-top: 12px;
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;
    @include tablet {
      display: none;
    }
  }

  &__count {
    position: absolute;
    top: -2px;
    right: 80px;
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;
    letter-spacing: 0.16px;

    @include tablet {
      top: 0;
      right: -15px;
      font-size: 16px;
      font-weight: 400;
      line-height: 140%;
    }
  }

  &__left {
    width: 100%;
    display: flex;
    flex-direction: column;

    &-top {
      display: none;

      @include tablet {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
    }
  }

  &__button-container {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 20px;
  }

  &__feedback-button {
    width: 100%;
    height: 50px;
    padding: 12px 28px !important;

    @include tablet {
      width: max-content;
      height: 46px;
    }
  }

  &__comments-block {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 20px;

    @include tablet {
      margin-top: 28px;
    }
  }
}
</style>
