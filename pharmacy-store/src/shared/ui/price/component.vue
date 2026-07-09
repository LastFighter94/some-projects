<template>
  <div
    :class="
      b(true, {
        'is-flexed': isFlexed,
        view,
        'checkout-recommended-price': isCheckoutRecommended,
      })
    "
  >
    <div v-if="price" :class="b('price-line').concat(` ${priceClass}`)">
      <div v-if="label && !isCheckoutRecommended" :class="b('label')">
        {{ label }}:
      </div>
      <span
        :class="
          b('price', { discount: !!discountPrice }, true).concat(
            ` ${priceValueClass}`,
          )
        "
      >
        {{ formatCurrency(price) }}{{ priceAfterText }}
      </span>
      <span v-if="bonuses" :class="b('bonuses')">
        <UiIcon
          v-if="!isGzTheme"
          width="24"
          height="24"
          :name="IconName.RUBB"
          :class="b('icon')"
        />
        <span v-if="isGzTheme">+</span>
        <span :class="b('bonuses-text')">{{ bonuses }}</span> {{ bonusText }}
      </span>
    </div>
    <div v-if="discountPrice" :class="b('discount-line').concat(discountClass)">
      <span :class="b('discount-value', true)">
        {{ formatCurrency(discountPrice) }}{{ priceAfterText }}
      </span>
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style.ts';
import { formatCurrency } from '@/shared/lib/formatter';
import { PriceViews } from './model';
import { IconName, UiIcon } from '@/shared/ui/icon';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';

const props = defineProps({
  label: {
    type: String,
    default: '',
  },
  price: {
    type: Number,
    default: 0,
  },
  discountPrice: {
    type: Number,
    default: 0,
  },
  priceClass: {
    type: String,
    default: '',
  },
  priceValueClass: {
    type: String,
    default: '',
  },
  discountClass: {
    type: String,
    default: '',
  },
  isFlexed: {
    type: Boolean,
    default: false,
  },
  priceAfterText: {
    type: String,
    default: '',
  },
  view: {
    type: String as PropType<PriceViews>,
    default: PriceViews.PRIMARY,
  },
  bonuses: {
    type: Number,
    default: undefined,
  },
  isCheckoutRecommended: {
    type: Boolean,
    default: false,
  },
});

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const { b } = useStyle('ui-price');

const bonusText = computed(() => {
  return declensionOfNum(props.bonuses || 0, ['бонус', 'бонуса', 'бонусов']);
});
</script>

<style scoped lang="scss">
$block: 'ui-price';

.#{$block} {
  &--is-flexed {
    display: flex;
    gap: 8px;
    @include desktop {
      flex-direction: column;
      align-items: flex-end;
    }
  }
  &__label {
    @include fontCapture(1);
    margin-right: 4px;
  }
  &__price-line {
    display: flex;
    align-items: center;
  }
  &__price {
    @include fontH4;
    font-weight: 700;

    &--discount.#{$block}__price--theme--366 {
      color: color(secondary);
    }
  }
  &__discount-line {
    display: flex;
    align-items: center;
  }
  &__discount-value {
    color: color(grey-nobel);
    text-decoration: line-through;
    margin-right: 4px;

    &--theme--gz {
      @include fontCapture(20px);
    }
    &--theme--366 {
      @include fontSmall(1);
      color: color(grey-dim);
      text-decoration-color: color(secondary);
    }
  }

  &__icon {
    color: color(primary);
  }

  &--checkout-recommended-price {
    flex-direction: column;
    align-items: unset !important;
    @include tablet {
      flex-direction: row;
    }
  }
}

.font-color-black {
  color: color(mine-shaft) !important;
}

.#{$block}--theme--gz.#{$block}--view--secondary {
  .#{$block} {
    &__price-line {
      flex-wrap: wrap;
    }

    &__label {
      @include fontMedRegular;

      width: 100%;
    }

    &__price {
      @include fontH2;
    }

    &__bonuses {
      @include fontMed15;

      color: color(denim);
      margin-left: 6px;
    }
  }
}

.#{$block}--theme--366.#{$block}--view--secondary {
  .#{$block} {
    &__price-line {
      flex-wrap: wrap;
      flex-direction: column-reverse;
      align-items: start;
    }

    &__label {
      @include fontMedRegular;

      width: 100%;
    }

    &__price {
      @include fontH2;
    }

    &__bonuses {
      display: flex;
      align-items: center;
      margin-bottom: 16px;
      gap: 4px;
    }

    &__bonuses-text {
      @include fontBoldRegular;

      color: color(primary);
    }
  }
}
</style>
