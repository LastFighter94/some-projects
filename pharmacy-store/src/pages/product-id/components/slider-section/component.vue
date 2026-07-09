<template>
  <div
    :class="b(true, { border })"
    :style="position ? { order: position } : null"
  >
    <div :class="b('header')">
      <div :class="b('title')">
        <h2 :class="b('title-text')">{{ title }}</h2>
        <ModalTooltip
          v-if="warning"
          :text="$t('product.detailedPage.warningToAnaloguesSection')"
          width="260px"
        >
          <UiIcon
            :class="b('header-icon')"
            :name="IconName.NOTE"
            sizes-via-css
          />
        </ModalTooltip>
      </div>
      <div :class="b('header-action')">
        <NuxtLink v-if="moreLink && moreText" :to="moreLink" :class="b('more')">
          {{ moreText }}
          <UiIcon :name="iconName" :class="b('more-icon')" sizes-via-css />
        </NuxtLink>
        <div v-if="isVisibleControls" :class="b('control')">
          <div ref="controlLast" :class="b('control-btn', { type: 'last' })">
            <UiIcon :name="IconName.ARROW_RIGHT_SMALL" width="14" height="34" />
          </div>
          <div ref="controlNext" :class="b('control-btn', { type: 'next' })">
            <UiIcon :name="IconName.ARROW_RIGHT_SMALL" width="14" height="34" />
          </div>
        </div>
      </div>
    </div>
    <UiSkeleton v-if="isLoading" height="358px" />
    <ProductSlider
      v-else
      :slides="data"
      :show-navigation="isDefaultTheme"
      :control-last="controlLast"
      :control-next="controlNext"
      :border="border"
      :hidden-chips="hiddenChips"
    />
    <div v-if="footerText" :class="b('footer')">{{ footerText }}</div>
    <NuxtLink
      v-if="moreLink && moreText"
      :to="moreLink"
      :class="b('more', { mobile: true })"
    >
      {{ moreText }}
      <UiIcon :name="iconName" :class="b('more-icon')" sizes-via-css />
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import { RouteLocationRaw } from 'vue-router';
import { useRuntimeConfig } from 'nuxt/app';
import { ProductCardData } from '@/features/product/card';
import { ProductSlider } from '@/features/product/slider';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { ModalTooltip } from '@/shared/ui/modal/tooltip';
import { UiSkeleton } from '@/shared/ui/skeleton';

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  position: {
    type: Number,
    default: 0,
  },
  data: {
    type: Array as PropType<ProductCardData[]>,
    default: () => [],
  },
  moreText: {
    type: String,
    default: '',
  },
  moreLink: {
    type: [Object, String, null] as PropType<RouteLocationRaw | null>,
    default: '',
  },
  footerText: {
    type: String,
    default: '',
  },
  warning: {
    type: Boolean,
    default: false,
  },
  border: {
    type: Boolean,
    default: false,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  hiddenChips: {
    type: Boolean,
    default: false,
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const { b } = useStyle('product-slider-section');
const iconName = computed<IconName>(() =>
  isDefaultTheme ? IconName.ARROW_RIGHT : IconName.ARROW_RIGHT_SMALL,
);

const isVisibleControls = computed(() => {
  return isDefaultTheme && props.data.length > 6;
});

const controlNext = ref(null);
const controlLast = ref(null);
</script>

<style scoped lang="scss">
$block: 'product-slider-section';

.#{$block} {
  position: relative;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  &__header-icon {
    transition: 0.3s ease;

    @include hover {
      color: color(primary) !important;
    }
  }
  &__title {
    display: flex;
    align-items: center;
  }
  &__more {
    display: none;
    align-items: center;
    color: color(primary);
    text-decoration: none;
    transition: 0.3s ease;

    @include tablet {
      display: flex;
    }

    &--mobile {
      display: flex;
      padding: 0 16px;
      margin-top: 16px;

      @include tablet {
        display: none;
      }
    }

    @include hover {
      color: color(secondary);
    }
  }
  &__more-icon {
    height: 34px;
  }
  &__footer {
    @include fontCapture;
    color: color(grey-dim);
  }

  &__control {
    display: none;
    align-items: center;
    gap: 8px;
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    -khtml-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;

    @include desktop {
      display: flex;
    }
    @include over-desktop {
      display: none;
    }
  }

  &__control-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    color: color(grey-nobel);
    border: 1px solid color(grey-nobel);
    border-radius: 50%;
    cursor: pointer;
    transition: 0.3s ease;

    &:hover:not(.swiper-button-disabled) {
      color: color(black-dark);
      background-color: color(grey-concrete);
      border-color: color(grey-concrete);
    }

    &--type--last {
      transform: rotate(180deg);
    }

    &.swiper-button-disabled {
      color: color(grey-whisper);
      border-color: color(grey-whisper);
      cursor: not-allowed;
    }
  }
}

.#{$block}--theme--366 {
  background-color: color(white-light);
  border-radius: 16px;

  @include small-desktop {
    padding: 40px 40px 60px;
  }

  .#{$block} {
    &__header {
      padding: 0 16px 16px;

      @include small-desktop {
        padding: 0 0 32px;
      }
    }
    &__header-action {
      display: flex;
      align-items: center;
      gap: 32px;
    }
    &__title {
      @include fontH2;
      gap: 12px;
    }
    &__header-icon {
      width: 21px;
      height: 19px;
      color: color(grey-dark-silver);

      @include tablet {
        width: 24px;
        height: 22px;
      }
    }
    &__more {
      @include fontBoldRegular;

      &--mobile {
        justify-content: center;
      }
    }
    &__more-icon {
      min-width: 16px;
      width: 16px;
      margin-left: 8px;
    }
    &__footer {
      display: none;

      @include small-desktop {
        display: block;
        margin-top: 12px;
      }
    }

    &__recommended {
      @include fontCapture(20px);
      color: color(grey-dim);
      margin-top: 16px;
      margin-left: 16px;

      @include tablet {
        margin-top: 12px;
        margin-left: 0;
      }
    }

    &__title-text {
      @include fontBoldH4;
      line-height: 28px;

      @include tablet {
        @include fontBoldH2;
        line-height: 33.6px;
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__header {
      padding: 0 16px 12px;
      border-bottom: 1px solid color(grey-whisper);

      @include tablet {
        padding: 0 0 20px 16px;
      }
    }
    &__header-icon {
      width: 21px;
      height: 19px;
      color: color(grey-nobel);

      @include tablet {
        width: 27px;
        height: 25px;
      }
    }
    &__title {
      gap: 8px;
    }

    &__title-text {
      @include fontMedH3Little;

      @include tablet {
        @include fontMedH1Little;
        line-height: 44px;
      }
    }

    &__more {
      @include fontMedRegular;
    }
    &__more-icon {
      min-width: 14px;
      width: 14px;
      margin-left: 13px;
    }
    &__footer {
      margin-top: 4px;
      padding: 0 16px;

      @include tablet {
        position: absolute;
        bottom: 0;
        left: 0;
        margin-top: 0;
      }
    }
  }
}
.#{$block}--border {
  .#{$block} {
    &__header {
      padding: 18px 24px;
      border: 1px solid color(grey-whisper);
    }
  }
}
</style>
