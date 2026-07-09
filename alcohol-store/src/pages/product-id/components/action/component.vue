<template>
  <div :class="b()">
    <div :class="b('left')">
      <div :class="b('rating')">
        <SvgIcon name="star20" width="14" height="14" />
        {{ rating }}
      </div>
      <p :class="b('feedback')">{{ reviewsCount }} отзывов</p>
    </div>
    <div :class="b('right')">
      <button
        :class="b('icon-button')"
        type="button"
        @click="(emit('onClickLike'), toggleIsActive())"
      >
        <SvgIcon
          :class="b('icon', { active })"
          name="heart"
          width="24"
          height="24"
        />
        <UiAlert
          v-if="isVisibleAlert"
          :class="b('alert')"
          text="Товар добавлен в избранное"
        />
      </button>
      <button
        :class="b('icon-button')"
        type="button"
        @click="emit('onClickShare')"
      >
        <SvgIcon name="share" width="24" height="24" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { UiAlert } from '~/shared/ui/alert';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('product-mobile-action');

withDefaults(
  defineProps<{
    rating?: number;
    reviewsCount?: number;
  }>(),
  {
    rating: 4.8,
    reviewsCount: 5,
  },
);

const emit = defineEmits<{
  (event: 'onClickLike'): void;
  (event: 'onClickShare'): void;
}>();

const active = ref(false);
const isVisibleAlert = ref(false);

function toggleIsActive() {
  active.value = !active.value;
  isVisibleAlert.value = true;
  setTimeout(() => {
    isVisibleAlert.value = false;
  }, 2000);
}
</script>

<style scoped lang="scss">
$block: 'product-mobile-action';

.#{$block} {
  margin-top: 12px;
  display: flex;
  justify-content: space-between;

  &__left {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__right {
    display: flex;
    align-items: center;
    gap: 20px;

    @include tablet {
      display: none;
    }
  }

  &__icon-button {
    position: relative;
    background: transparent;
    border: 0;
    padding: 0;
    line-height: 0;
    cursor: pointer;
  }

  &__icon {
    fill: none;

    &--active {
      fill: color(amethyst-purple);
    }
  }

  &__alert {
    position: fixed;
    top: 35%;
    right: 55px;
    z-index: 1000;
  }

  &__rating {
    padding: 4px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border-radius: 4px;
    background-color: color(soft-grey);
    color: color(dark-violet);
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;
  }

  &__feedback {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }
}
</style>
