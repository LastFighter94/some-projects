<template>
  <div :class="b()">
    <div :class="b('top')">
      <p :class="b('rating')">{{ displayRating }}</p>

      <StarsFill :rating="props.rating" />
    </div>

    <div :class="b('feedback')">
      <p :class="b('text')">143 оценки • 129 отзывов</p>
    </div>
    <div :class="b('button-container')">
      <UiButton
        :class="b('button')"
        :size="BtnSizes.Expends"
        name="Оставить отзыв"
        @click="toggleVisibleModal"
      />
      <ModalDialog v-model:show="isModalOpened">
        <template #content>
          <SendFeedback />
        </template>
      </ModalDialog>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { StarsFill } from '~/features/starsFill';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { SendFeedback } from '~/pages/product-id/components/send-feedback';
import { useStyle } from '@/shared/lib/style';

const props = withDefaults(
  defineProps<{
    rating?: number | string;
  }>(),
  { rating: 4.5 },
);

const isModalOpened = ref(false);

const displayRating = computed(() => (4.5).toFixed(1).replace('.', ','));

function toggleVisibleModal() {
  isModalOpened.value = true;
}

const { b } = useStyle('customer-reviews-rating-block');
</script>

<style scoped lang="scss">
$block: 'customer-reviews-rating-block';

.#{$block} {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border-radius: 16px;
  background: color(light-grey);

  @include tablet {
    margin-top: 28px;
    min-width: 293px;
    padding: 24px;
  }

  &__top {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__rating {
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;

    @include tablet {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__button {
    @include tablet {
      display: none;
    }
  }
}
</style>
