<template>
  <div :class="[b(), `modal-finished-alert--${variant}`]">
    <h1 :class="b('title')">{{ title }}</h1>
    <p :class="b('text')">
      {{ text }}
      <span :class="b('email')">{{ email }}</span>
      <span :class="b('other-email')">{{ otherEmail }}</span>
    </p>
    <div :class="b('image-container')">
      <img :class="b('image')" :src="imageUrl" alt="image" />
    </div>
    <UiButton
      v-if="buttonName"
      :class="b('button')"
      :size="BtnSizes.ExpendsWithHeight"
      :name="buttonName"
    />
  </div>
</template>

<script setup lang="ts">
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import type { ModalFinishedAlertTypes } from '~/features/modal-finished-alert/model';
import { useStyle } from '~/shared/lib/style';

withDefaults(
  defineProps<{
    title: string;
    text: string;
    email?: string;
    imageUrl?: string;
    buttonName?: string;
    otherEmail?: string;
    variant?: ModalFinishedAlertTypes;
  }>(),
  {
    variant: 'default',
    email: undefined,
    imageUrl: undefined,
    buttonName: undefined,
    otherEmail: undefined,
  },
);

const { b } = useStyle('modal-finished-alert');
</script>

<style scoped lang="scss">
$block: 'modal-finished-alert';

.#{$block} {
  width: 100%;
  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include tablet {
      font-size: 24px;
      font-weight: 700;
    }
  }

  &__text {
    margin-top: 8px;
    color: color(dark-grey);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;

    @include tablet {
      margin-top: 12px;
      max-width: 340px;
    }
  }

  &__email {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 140%;
  }

  &__other-email {
    display: block;
    margin-top: 16px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;
    transition: color 0.3s;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      line-height: 140%;
    }

    @include hover {
      color: color(bluebell);
    }
  }

  &__image-container {
    display: flex;
    justify-content: center;
    margin-top: 38px;

    @include tablet {
      margin-top: 44px;
    }
  }

  &__image {
    max-width: 247px;
    min-height: 181px;

    @include tablet {
      max-width: 351px;
    }
  }

  &__button {
    margin-top: 38px;

    @include tablet {
      margin-top: 48px;
    }
  }
}

.#{$block}--primary {
  .#{$block}__title {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
    }
  }

  .#{$block}__text {
    max-width: unset;
    margin-top: 16px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      line-height: 130%;
    }
  }
}
</style>
