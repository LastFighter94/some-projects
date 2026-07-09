<template>
  <div :class="b('shop-info-block')">
    <div v-if="!modalDesktop && !modalMobile" :class="b('average-rating')">
      <div>
        <StarsFill :rating="averageRating" :icon-size="'20'" />
        <span :class="b('secondary-text', { little: true })">
          По оценке {{ ratingNumber }} покупателей
        </span>
      </div>
      <span :class="b('primary-text', { big: true })">4/5</span>
    </div>

    <div v-if="modalDesktop || modalMobile">
      <h1 v-if="!modalMobile" :class="b('title')">Все отзывы</h1>

      <div :class="b('shop-about-block-rates')">
        <div>
          <SvgIcon name="star20" :width="'16px'" :height="'16px'" />
          {{ averageRating }}
          <span :class="b('secondary-text')"
            >• <u>{{ feedbackNum }} отзывов</u></span
          >
        </div>
      </div>

      <OrderRegisterShopAddressBlock />
    </div>

    <div
      :class="[
        modalDesktop ? b('overflow-feedback') : '',
        b('shop-feedbacks-wrapper'),
      ]"
    >
      <div :class="b('shop-feedbacks-block', { flexColumn: !!modalMobile })">
        <span :class="b('primary-text')">{{ ratingNumber }} отзывов</span>
        <UiSelect
          v-model="selectedValue"
          :options="sortCategoryOptions"
          :width="'200px'"
        />
      </div>

      <FeedbackCard
        v-for="i in feedbackNum"
        :key="i"
        :with-border-bottom="i !== 5 && true"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { FeedbackCard } from '~/shared/ui/feedback-card';
import { sortCategoryOptions } from '~/pages/product-catalog-category/models.ts';
import { UiSelect } from '~/shared/ui/ui-input/select';
import { StarsFill } from '~/features/starsFill';
import { SvgIcon } from '~/shared/ui/svg';
import { OrderRegisterShopAddressBlock } from '~/pages/order-registration/map-section/components/adress-block';

const { b } = useStyle('order-register-feedbacks-block');

const selectedValue = ref(''); // or ref<number | string>('') depending on your option values

const ratingNumber = 150;
const feedbackNum = 5;
const averageRating = 4.5;

defineProps<{
  modalDesktop?: boolean;
  modalMobile?: boolean;
}>();
</script>

<style scoped lang="scss">
$block: 'order-register-feedbacks-block';

.#{$block} {
  &__shop-info-block {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__shop-about-block {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__shop-about-block-rates {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__average-rating {
    display: flex;
    padding: 20px;
    justify-content: space-between;
    align-items: start;
    background-color: color('light-grey');
    border-radius: 16px;

    > div {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
  }

  @include tablet {
    margin-top: 28px;
  }

  &__shop-feedbacks-block {
    display: flex;
    justify-content: space-between;
    align-items: center;

    &--flexColumn {
      flex-direction: column;
      align-items: start;
      gap: 10px;
    }
  }

  &__primary-text {
    color: color('text-pr');
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */

    &--big {
      font-size: 24px;
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 28.8px */
    }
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

  &__overflow-feedback {
    height: 400px;
    overflow: auto;
  }

  &__shop-feedbacks-wrapper {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__flex-column {
    display: flex;
    flex-direction: column;
  }
}
</style>
