<template>
  <div :class="[b(), `waiting-list-empty--${variant}`]">
    <div :class="b('top')">
      <p :class="b('title')">{{ title }}</p>
      <p :class="b('text')">
        {{ text }}
      </p>
      <UiButton
        v-if="variant === 'default'"
        name="Перейти к покупкам"
        :size="BtnSizes.VerySlim"
        :class="b('button-desktop')"
      />
      <UiButton
        v-if="variant === 'primary'"
        name="В каталог"
        :size="BtnSizes.VerySlim"
        :class="b('button-mobile-primary')"
      />
    </div>
    <div :class="b('bottom')">
      <img :class="b('image')" :src="WaitinglistEmpty" alt="empty image" />
      <UiButton
        v-if="variant === 'default'"
        name="Перейти к покупкам"
        :size="BtnSizes.VerySlim"
        :class="b('button-mobile')"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import WaitinglistEmpty from '~/assets/images/waiting-list-empty.png';
import type { EmptyPageVariants } from '~/features/empty-page/model';
import { useStyle } from '~/shared/lib/style';

withDefaults(
  defineProps<{
    title: string;
    text: string;
    variant?: EmptyPageVariants;
  }>(),
  {
    variant: 'default',
  },
);

const { b } = useStyle('waiting-list-empty');
</script>

<style scoped lang="scss">
$block: 'waiting-list-empty';

.#{$block} {
  margin-top: 24px;

  @include small-desktop {
    margin-top: 32px;
    display: flex;
    align-items: center;
    gap: 50px;

    &__bottom {
      order: 1;
    }
    &__top {
      order: 2;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
    }
  }

  &__text {
    margin-top: 12px;
    color: color(dark-grey);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;

    @include small-desktop {
      max-width: 438px;
    }
  }

  &__bottom {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }

  &__button-mobile {
    width: 100%;
    height: 46px;

    @include small-desktop {
      display: none;
    }
  }

  &__button-desktop {
    display: none;
    margin-top: 20px;
    max-width: 198px;
    height: 47px;
    white-space: nowrap;

    @include small-desktop {
      display: block;
    }
  }

  &__image {
    margin-top: 12px;
    max-width: 211px;

    @include small-desktop {
      margin-top: 0;
      max-width: 266px;
    }
  }

  &--primary {
    display: flex;
    flex-direction: column;

    @include small-desktop {
      gap: 20px;
      margin-top: 16px;
    }

    .#{$block}__title {
      color: color(dark-violet);
      font-size: 24px;
      font-weight: 700;
      line-height: 120%;

      @include small-desktop {
        font-size: 36px;
        line-height: 130%;
      }
    }

    .#{$block}__text {
      max-width: 298px;
      text-align: center;
    }

    .#{$block}__top {
      display: flex;
      flex-direction: column;
      align-items: center;
      order: 1;
    }

    .#{$block}__bottom {
      order: unset;
    }

    .#{$block}__button-mobile-primary {
      margin-top: 20px;
      min-width: 230px;
      height: 46px;

      @include small-desktop {
        margin-top: 24px;
        min-width: 200px;
        height: 50px;
      }
    }
  }
}
</style>
