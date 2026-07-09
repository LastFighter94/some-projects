<template>
  <div :class="b()">
    <div :class="b('top')">
      <p :class="b('title')">
        Отзывы покупателей
        <span v-if="count > 0" :class="b('count')">{{ count }}</span>
      </p>
      <div v-if="count > 0" :class="b('button-container')">
        <UiButton
          :class="b('button')"
          :size="BtnSizes.Expends"
          name="Оставить отзыв"
          @click="toggleVisibleModal"
        />
        <ModalDialog v-model:show="isModalOpened" max-width="500px">
          <template #content>
            <SendFeedback />
          </template>
        </ModalDialog>
      </div>
    </div>

    <div v-if="count > 0" :class="b('wrapper')">
      <div :class="b('wrapper-top')">
        <CustomerReviewsRatingBlock />
        <CustomerReviewsWineInfo />
      </div>
      <CustomerReviewsFeedbackBlock
        :id="1"
        :gallery="feedbackGallery"
        :autoplay-delay="4000"
        autoplay
      />
    </div>

    <div v-else :class="b('wrapper-empty')">
      <div :class="b('stars')">
        <img :class="b('image')" :src="image" alt="image" />
      </div>

      <div :class="b('empty-info')">
        <p :class="b('subtitle')">Отзывов пока нет</p>
        <p :class="b('text')">
          Отзывы могут оставлять только пользователи, купившие товар. Так мы
          заботимся о честном рейтинге.
        </p>
        <div :class="b('empty-button')">
          <UiButton
            :class="b('button')"
            :size="BtnSizes.Expends"
            name="Оставить отзыв"
          />
        </div>
      </div>

      <UiButton
        :class="b('empty-bottom-button')"
        :size="BtnSizes.Expends"
        name="Оставить отзыв"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { CustomerReviewsRatingBlock } from '~/pages/product-id/components/customer-reviews/rating-block';
import { CustomerReviewsWineInfo } from '~/pages/product-id/components/customer-reviews/wine-info-block';
import { CustomerReviewsFeedbackBlock } from '~/pages/product-id/components/customer-reviews/feedback-block';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { feedbackGallery } from '~/pages/product-id/components/customer-reviews/feedback-block/model';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { SendFeedback } from '~/pages/product-id/components/send-feedback';
import image from '~/assets/images/product/empty-feedback.png';
import { useStyle } from '@/shared/lib/style';

withDefaults(
  defineProps<{
    count?: number;
  }>(),
  {
    count: 0,
  },
);

const isModalOpened = ref(false);

function toggleVisibleModal() {
  isModalOpened.value = true;
}

const { b } = useStyle('product-customer-reviews');
</script>

<style scoped lang="scss">
$block: 'product-customer-reviews';

.#{$block} {
  margin-top: 40px;
  display: flex;
  flex-direction: column;

  @include tablet {
    margin-top: 80px;
  }

  &__top {
    @include tablet {
      display: flex;
      justify-content: space-between;
    }
  }

  &__title {
    width: max-content;
    position: relative;
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;

    @include tablet {
      font-size: 36px;
      line-height: 130%;
    }
  }

  &__count {
    position: absolute;
    top: 0;
    right: -8px;
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;
  }

  &__button {
    display: none;
    white-space: nowrap;

    @include tablet {
      display: block;
    }
  }

  &__wrapper-top {
    @include tablet {
      display: flex;
      justify-content: space-between;
      gap: 8px;
    }
  }

  &__wrapper-empty {
    display: flex;
    flex-direction: column;

    @include small-desktop {
      flex-direction: row;
    }
  }

  &__empty-info {
    order: 1;
  }
  &__stars {
    order: 2;
  }
  &__empty-bottom-button {
    order: 3;
  }

  &__empty-info {
    @include small-desktop {
      min-width: 50%;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
  }

  &__stars {
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: 50%;
    margin-top: 12px;

    @include small-desktop {
      margin: 0;
    }
  }

  &__image {
    max-width: 171px;

    @include small-desktop {
      max-width: 271px;
    }
  }

  &__subtitle {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
    margin-top: 24px;

    @include small-desktop {
      font-size: 24px;
      font-weight: 700;
      line-height: 120%;
    }
  }

  &__text {
    color: color(dark-grey);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;

    @include small-desktop {
      margin: 12px 0 20px 0;
      max-width: 438px;
    }
  }

  &__empty-button {
    display: none;
    max-width: 164px;

    @include small-desktop {
      display: block;
    }
  }

  &__empty-bottom-button {
    margin-top: 16px;
    width: 100%;
    max-width: 320px;
    align-self: center;

    @include small-desktop {
      display: none;
    }
  }

  @include small-desktop {
    display: flex;
    flex-direction: column;

    &__wrapper-empty {
      margin-top: 56px;
    }

    &__empty-info,
    &__stars {
      order: initial;
    }
  }

  &__feedback {
    &-title {
      color: color(dark-violet);
      font-size: 24px;
      font-weight: 700;
      line-height: 120%;
    }

    &-stars {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 16px 24px;
      border-radius: 16px;
      background-color: color(ghost-lavender);
      margin-top: 16px;
      @include tablet {
        margin-top: 20px;
      }
    }

    &-icon-star {
      color: color(low-violet);
    }

    &-text {
      color: color(dark-grey);
      font-size: 14px;
      font-weight: 500;
      line-height: 130%;
    }

    &-textarea-block {
      margin-top: 12px;
    }

    &-upload-photo {
      display: flex;
      gap: 12px;
      width: 100%;
      padding: 16px;
      border-radius: 16px;
      border: 1px dashed color(amethyst-purple);
      background-color: color(soft-violet);
      margin-top: 12px;
    }

    &-wrapper {
      &-top {
        color: color(amethyst-purple);
        font-size: 14px;
        font-weight: 600;
        line-height: 130%;
      }

      &-center,
      &-bottom {
        color: color(text-sc-two);
        font-size: 14px;
        font-weight: 500;
        line-height: 130%;
      }

      &-bottom {
        color: color(dark-grey);
      }
    }

    &-button {
      margin-top: 20px;

      @include tablet {
        margin-top: 16px;
      }
    }

    &-accept {
      margin-top: 12px;
      &-text,
      &-text-color {
        color: color(dark-secondary-grey);
        font-size: 14px;
        font-weight: 500;
        line-height: 130%;
        transition: color 0.2s;
      }

      &-text-color {
        color: color(amethyst-purple);

        @include hover {
          color: color(bluebell);
        }
      }
    }
  }
}
</style>
