<template>
  <div :class="b()">
    <div :class="b('shop-header')">
      <p :class="b('shop-name', { isBigHeadText: !!props.isBigHeadText })">
        Красное&Белое
      </p>
      <SvgIcon
        :name="iconName ?? 'bigArrowRight'"
        :class="b('right-arrow-icon')"
      />
    </div>
    <div :class="b('rating-block')">
      <SvgIcon name="star20" width="16" height="16" />
      <p :class="b('rating-feedback')">
        4,5 • 5 <span :class="b('feedback')">отзывов</span>
      </p>
    </div>

    <slot name="images" />

    <p :class="b('address')">ул. Симонова, д. 256, лит. А</p>

    <div :class="b('metro-block')">
      <SvgIcon name="metro" width="16" height="16" />
      <p :class="b('metro')">Воронцовская</p>
      <SvgIcon name="personWalk" width="16" height="16" />
      <p :class="b('min')">6 мин.</p>
    </div>

    <p :class="b('schedule')">Ежедневно 9:00—18:00</p>

    <div :class="b('payment-methods')">
      <div :class="b('cash')">
        <SvgIcon :class="b('icon')" name="creditCard" width="16" height="16" />
        Картой
      </div>
      <div :class="b('by-card')">
        <SvgIcon
          :class="b('icon')"
          name="cash"
          width="16"
          height="16"
        />Наличными
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { type PropType } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import { SvgIcons } from '~/shared/ui/svg/model.ts';
import { CardTypes } from '~/shared/ui/ui-button/button-card/model.ts';

const props = defineProps({
  iconName: {
    type: String as PropType<keyof typeof SvgIcons>,
    default: CardTypes.Usual,
  },
  isBigHeadText: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('shop-info-block');
</script>

<style scoped lang="scss">
$block: 'shop-info-block';

.#{$block} {
  &__shop-header {
    display: flex;
    justify-content: space-between;
  }

  &__right-arrow-icon {
    color: color('amethyst-purple');
  }

  &__shop-name {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;

    &--isBigHeadText {
      @include tablet {
        font-size: 40px;
        font-style: normal;
        font-weight: 700;
        line-height: 130%; /* 52px */
      }
    }
  }

  &__rating-block {
    margin-top: 9px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__rating-feedback,
  &__feedback {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__feedback {
    text-decoration: underline;
  }

  &__address {
    margin-top: 10px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      margin-top: 13px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__metro-block {
    margin-top: 4px;
    display: flex;
    align-items: center;

    @include small-desktop {
      margin-top: 6px;
    }
  }

  &__metro {
    margin: 0 10px 0 4px;
  }

  &__metro,
  &__min {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__schedule {
    margin-top: 4px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      margin-top: 6px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__payment-methods {
    margin-top: 12px;
    display: flex;
    align-items: center;
    gap: 4px;

    @include small-desktop {
      margin-top: 16px;
    }
  }

  &__cash,
  &__by-card {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    border-radius: 8px;
    border: 1px solid color(amethyst-purple);
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }
}
</style>
