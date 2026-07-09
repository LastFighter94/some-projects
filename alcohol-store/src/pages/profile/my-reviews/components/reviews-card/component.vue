<template>
  <div :class="b()">
    <div :class="b('top')">
      <div :class="b('tools')">
        <UiStatus
          :clsass="b('status')"
          icon="warningCircle"
          text="На модерации"
        />

        <div :class="b('delete')">
          <SvgIcon :class="b('delete-icon')" name="delete" />
          Удалить
        </div>
      </div>

      <div :class="b('product')">
        <div :class="b('image-review')">
          <img :src="imgChampagne" alt="image" />
        </div>

        <div :class="b('description')">
          <div :class="b('stars')">
            <component
              :is="SvgIcons.star20"
              v-for="(val, index) in maxRating"
              :key="index"
              :class="[
                b('icon-star'),
                { [b('icon-star--active')]: val <= rating },
              ]"
            />
            <p :class="b('rating')">6 отзывов</p>
          </div>

          <p :class="b('text')">
            Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л
          </p>
        </div>
      </div>
    </div>

    <div :class="b('review')">{{ item.feedbackText }}</div>

    <div :class="b('bottom')">
      <div :class="b('buttons')">
        <ButtonReaction :selected="false" :count="15" />
        <ButtonReaction
          :selected="false"
          :reaction-svg="ButtonReactionTypes.Dislike"
          :count="1"
        />
      </div>

      <div :key="item.id" :class="b('gallery')">
        <img
          v-for="(image, imgIdx) in item.images.slice(0, maxImageVisibility)"
          :key="image.id ?? `${item.id}-${imgIdx}`"
          :class="b('image')"
          :src="image.imageUrl"
          alt="image"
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
import { UiStatus } from '~/shared/ui/status';
import imgChampagne from '~/assets/images/champagne.png';
import { useStyle } from '~/shared/lib/style';
import { SvgIcons } from '~/shared/ui/svg/model';

defineProps<{
  item: IFeedbackGalleryItem;
  id: string | number;
}>();

const maxImageVisibility = ref(3);
const maxRating = ref(5);
const rating = ref(4);

const emit = defineEmits<{
  (
    event: 'open-modal',
    payload: { item: IFeedbackGalleryItem; image?: IFeedbackGalleryImages },
  ): void;
}>();

function openModal(item: IFeedbackGalleryItem, image?: IFeedbackGalleryImages) {
  emit('open-modal', { item, image });
}

const { b } = useStyle('my-reviews-card');
</script>

<style scoped lang="scss">
$block: 'my-reviews-card';

.#{$block} {
  position: relative;
  border-radius: 16px;
  background: color(light-grey);
  padding: 20px 24px;

  &__tools {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__delete {
    display: flex;
    align-items: center;
    gap: 6px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__product {
    margin-top: 18px;
    display: flex;
    gap: 12px;

    @include small-desktop {
      margin-top: 16px;
    }
  }

  &__image-review {
    min-width: 64px;
    height: 64px;
    padding: 5px 6px 7px 6px;
    border-radius: 8px;
    background-color: color(white);

    @include small-desktop {
      width: 84px;
      height: 84px;
      padding: 4px 5px 6px 5px;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: inherit;
    }
  }

  &__description {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__text {
    color: color(dark-violet);
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    align-self: stretch;

    @include small-desktop {
      font-size: 18px;
      line-height: 140%;
    }
  }

  &__rating {
    margin-left: 6px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__stars {
    display: flex;
    align-items: center;
  }

  &__icon-star {
    color: color(low-violet);
    width: 14px;
    height: 14px;
    @include small-desktop {
      width: 20px;
      height: 20px;
    }
  }

  &__icon-star--active {
    color: color(amethyst-purple);
  }

  &__review {
    margin-top: 14px;
    color: color(graphite);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      margin-top: 16px;
    }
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
    width: 42px;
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
