<template>
  <div :class="[b(), { [b('feedback-page')]: isFeedbackPage }]">
    <div :class="b('user')">
      <div :class="b('user-left')">
        <p :class="b('title')">{{ item.title }}</p>
        <p :class="b('text')">{{ item.text }}</p>
      </div>

      <div :class="b('user-right')">
        <div :class="b('stars')">
          <SvgIcon
            v-for="(val, index) in maxRating"
            :key="index"
            name="star20"
            width="14"
            height="14"
            :class="[
              b('icon-star'),
              { [b('icon-star--active')]: val <= item.rating },
            ]"
          />
        </div>
        <p :class="b('count')">{{ item.rating }}/{{ maxRating }}</p>
      </div>
    </div>

    <div :class="b('feedback')">{{ item.feedbackText }}</div>

    <div :class="b('bottom')">
      <div :class="b('buttons')">
        <ButtonReaction :selected="isLike" :count="15" @click="toggleIsLike" />
        <ButtonReaction
          :selected="isDisLike"
          :reaction-svg="ButtonReactionTypes.Dislike"
          :count="1"
          @click="toggleIsDisLike"
        />
      </div>

      <div :key="item.id" :class="b('gallery')">
        <img
          v-for="(image, imgIdx) in item.images.slice(0, maxImageVisibility)"
          :key="image.id ?? `${item.id}-${imgIdx}`"
          :class="b('image')"
          :src="image.imageUrl"
          alt="image"
          @click="openModal(item, image)"
        />
        <div
          v-if="item.images.length > maxImageVisibility"
          :class="b('image-count')"
          @click="openModal(item, item.images[maxImageVisibility])"
        >
          +{{ item.images.length - maxImageVisibility }}
        </div>
      </div>
    </div>
  </div>

  <ModalDialog
    v-if="!isFeedbackPage"
    v-model:show="isModalOpened"
    :view="ModalDialogViews.TERTIARY"
    mobile-display-center
  >
    <template #content>
      <FeedbackGalleryModal
        :gallery="item.images"
        :start-image="selectedImage"
      />
    </template>
  </ModalDialog>

  <ModalDialog
    v-else
    v-model:show="isModalOpened"
    :view="ModalDialogViews.TERTIARY"
    max-width="960px"
    mobile-display-center
  >
    <template #content>
      <FeedbackIdPageModal
        :gallery-items="item.images"
        :start-image="selectedImage"
      />
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { ButtonReaction } from '~/shared/ui/ui-button/button-reaction';
import { ButtonReactionTypes } from '~/shared/ui/ui-button/button-reaction/model';
import {
  type IFeedbackGalleryItem,
  type IFeedbackGalleryImages,
} from '~/pages/product-id/components/customer-reviews/feedback-block/model';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { FeedbackGalleryModal } from '~/pages/product-id/components/feedback-gallery-modal';
import { FeedbackIdPageModal } from '~/pages/product-id/components/feedback-id-page-modal';
import { useStyle } from '~/shared/lib/style';

withDefaults(
  defineProps<{
    item: IFeedbackGalleryItem;
    id: string | number;
    isFeedbackPage?: boolean;
  }>(),
  {
    isFeedbackPage: false,
  },
);

const maxRating = 5;
const maxImageVisibility = ref(3);
const isLike = ref(false);
const isDisLike = ref(false);
const isModalOpened = ref(false);
const selectedImage = ref<IFeedbackGalleryImages | undefined>(undefined);

function openModal(item: IFeedbackGalleryItem, image?: IFeedbackGalleryImages) {
  selectedImage.value = image ?? item.images[0];
  isModalOpened.value = true;
}

function toggleIsLike() {
  isLike.value = !isLike.value;
}

function toggleIsDisLike() {
  isDisLike.value = !isDisLike.value;
}

const { b } = useStyle('feedback-comment-slide');
</script>

<style scoped lang="scss">
$block: 'feedback-comment-slide';

.#{$block} {
  position: relative;
  border-radius: 16px;
  background: color(light-grey);
  padding: 20px 24px;

  &__user {
    display: flex;
    justify-content: space-between;
    width: 100%;
  }
  &__title {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 120%;
    @include tablet {
      font-size: 18px;
      line-height: 140%;
    }
  }
  &__text {
    color: color(dark-grey);
    margin-top: 8px;
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }
  &__user-right {
    display: flex;
    gap: 8px;
  }
  &__count {
    color: color(text-pr-two);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }
  &__icon-star {
    color: color(low-violet);
  }
  &__icon-star--active {
    color: color(amethyst-purple);
  }

  &__feedback {
    overflow: hidden;
    color: color(graphite);
    text-overflow: ellipsis;
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
    align-self: stretch;
  }

  &__bottom {
    margin-top: 16px;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }
  &__buttons {
    display: flex;
    gap: 8px;
  }

  &__gallery {
    display: flex;
    gap: 4px;
  }
  &__image {
    max-width: 42px;
    height: 56px;
    cursor: pointer;
  }
  &__image-count {
    width: 42px;
    height: 56px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: color(ice-moon);
    border-radius: 8px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;
  }
}
</style>
