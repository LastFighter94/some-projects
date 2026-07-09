<template>
  <div :class="b()">
    <NuxtLink :to="routerName.PROFILE_MAIN_PAGE" :class="b('head')">
      <SvgIcon
        :class="b('arrow-icon')"
        name="arrowLeft"
        width="24"
        height="24"
      />
      Мои отзывы
      <span :class="b('review-count')">{{ feedbackGallery.length ?? 0 }}</span>
    </NuxtLink>

    <template v-if="feedbackGallery.length > 0">
      <p :class="b('title')">Ждут вашей оценки</p>

      <MyReviewsCarousel :class="b('carousel')" />
      <div :class="b('cards-block')">
        <MyReviewsCard
          v-for="items in feedbackGallery"
          :id="1"
          :key="items.id"
          :item="items"
        />
      </div>
    </template>

    <EmptyPage
      v-if="!feedbackGallery.length"
      title="Отзывов пока нет"
      text="Вы еще не оставляли отзывы. Покупайте товары и делитесь своим мнением, чтобы помочь другим покупателям сделать выбор."
    />
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { routerName } from '~/router/model.ts';
import { MyReviewsCarousel } from '~/pages/profile/my-reviews/components/reviews-carousel';
import { MyReviewsCard } from '~/pages/profile/my-reviews/components/reviews-card';
import { feedbackGallery } from '~/pages/product-id/components/customer-reviews/feedback-block/model';
import { EmptyPage } from '~/features/empty-page';

import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('my-reviews');
</script>

<style scoped lang="scss">
$block: 'my-reviews';

.#{$block} {
  width: 100%;
  @include small-desktop {
    max-width: 1040px;
  }

  &__arrow-icon {
    @include small-desktop {
      display: none;
    }
  }

  &__head {
    width: max-content;
    position: relative;
    display: flex;
    align-items: center;
    gap: 6px;
    color: color(dark-violet);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;
    text-decoration: none;

    @include small-desktop {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__review-count {
    position: absolute;
    top: 0;
    right: -8px;
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 14px;
      top: 2px;
      right: -10px;
    }
  }

  &__title {
    margin-top: 24px;
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      margin-top: 32px;
      font-size: 24px;
    }
  }

  &__carousel {
    margin-top: 24px;

    @include small-desktop {
      margin-top: 38px;
    }
  }

  &__cards-block {
    display: flex;
    flex-direction: column-reverse;
    gap: 12px;

    @include small-desktop {
      gap: 16px;
    }
  }
}
</style>
