<template>
  <div :class="b(true)">
    <div :class="b('app-icon-container')">
      <UiIcon
        :class="b('app-icon')"
        :name="isDefaultTheme ? IconName.APP_366_LOGO : IconName.APP_GZ_LOGO"
        width="100%"
        height="100%"
        type="solid"
        is-filled
      />
    </div>
    <div :class="b('app-info-container')">
      <h4 :class="b('app-title')">{{ $t('header.applicationTitle') }}</h4>
      <p v-if="isDefaultTheme" :class="b('app-description')">
        {{ $t('header.doubleBonus') }}
      </p>
      <div v-if="isGzTheme" :class="b('app-rating-container')">
        <UiIcon
          v-for="(star, index) in 5"
          :key="`${star}-${index}`"
          :name="IconName.STAR"
          type="solid"
          width="14"
          height="14"
          :class="b('star')"
        />
      </div>
    </div>
    <FormButton :class="b('button')" @click="goAppPage">
      {{ $t('header.open') }}
    </FormButton>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { FormButton } from '@/shared/ui/form/button';
import { routerPath } from '@/router';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

const goAppPage = () => {
  navigateTo(routerPath.mobileApp());
};

const { b } = useStyle('application-button');
</script>

<style scoped lang="scss">
$block: application-button;

.#{$block} {
  position: relative;
  display: flex;
  width: 100%;
  background: color(white-light);

  @include small-desktop {
    display: none;
  }

  &__app-icon-container {
    margin-right: 8px;

    @include small-tablet {
      margin-right: 12px;
    }
  }

  &__app-info-container {
    flex: 1;
  }

  &__button {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    border-radius: 4px !important;
  }
}

.#{$block}--theme--366 {
  height: 48px;
  padding: 8px 9px;

  .#{$block} {
    &__app-icon-container {
      width: 32px;
      height: 32px;
    }

    &__button {
      @include fontBoldCapture;
      line-height: 20px;
      right: 9px;
      padding: 6px 10px !important;

      @include small-tablet {
        padding: 6px 26px !important;
      }
    }

    &__app-title {
      @include fontBoldCapture;
      line-height: 16px;
    }

    &__app-description {
      @include fontSmall;
      line-height: 16px;
    }
  }
}

.#{$block}--theme--gz {
  height: 56px;
  padding: 8px 16px 8px 9px;

  .#{$block} {
    &__app-icon-container {
      width: 40px;
      height: 40px;
    }

    &__button {
      @include fontMedCapture;
      line-height: 24px;
      right: 8px;
      padding: 4px 8px !important;
      min-width: fit-content;

      @include small-tablet {
        padding: 4px 32px !important;
        right: 16px;
      }
    }

    &__app-title {
      @include fontCapture;
      line-height: 20px;
    }

    &__app-rating-container {
      display: flex;
      gap: 4px;
      flex-wrap: nowrap;
      margin-top: 2px;
    }

    &__star {
      color: color(supernova);
    }
  }
}
</style>
