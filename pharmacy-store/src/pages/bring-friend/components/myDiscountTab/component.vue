<template>
  <div :class="b(true)">
    <div :class="b('block')">
      <h3 :class="b('title')">{{ $t('bringFriend.yourDiscountLevel') }}</h3>

      <p :class="b('description')">
        {{ $t('bringFriend.moreOrdersMoreDiscount') }}
      </p>

      <ul :class="b('list')">
        <li
          v-for="(tier, index) in referralTier?.tiers"
          :key="`tier - ${index}`"
          :class="
            b('list-item', {
              active: isActive(tier),
            })
          "
        >
          <div :class="b('text')">
            <h4 :class="b('sub-title')">
              {{ parseInt(String(tier.threshold), 10) + 1 }}
              {{ $t('bringFriend.sOrder') }}
            </h4>
            <div v-if="isActive(tier)" :class="b('active-text')">
              <div :class="b('check-circle')">
                <UiIcon
                  :name="IconName.CHECKBOX_ARROW"
                  width="8"
                  height="8"
                  :class="b('icon')"
                />
              </div>
              <span :class="b('description')">
                {{ $t('bringFriend.discountActive') }}
              </span>
            </div>
          </div>

          <div :class="b('percent')">-{{ tier.percentage.toFixed(0) }}%</div>
        </li>
      </ul>
    </div>

    <FormButton
      :class="b('button')"
      :style-type="ButtonStyle.FILLED"
      @click="navigateTo(routerPath.index())"
    >
      {{ $t('bringFriend.toPurchase') }}
    </FormButton>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { routerPath } from '@/router';
import { IconName, UiIcon } from '@/shared/ui/icon';
import {
  IReferralTier,
  ITier,
} from '@/entities/referral/model/server-model.ts';

const props = defineProps({
  referralTier: {
    type: Object as PropType<IReferralTier | null>,
    default: () => null,
  },
});

const currentLevel = computed(() => {
  return props.referralTier?.currentTier || 0;
});

function isActive(tier: ITier) {
  return currentLevel.value >= tier.threshold;
}

const { b } = useStyle('my-discount-tab');
</script>

<style scoped lang="scss">
$block: my-discount-tab;

.#{$block} {
  &__block {
    padding: 12px 16px;
    border-radius: 12px;
    width: 100%;
    height: fit-content;
    background: color(grey-wild-sand);

    @include small-desktop {
      width: calc(50% - 12px);
    }
  }

  &__title {
    @include fontBoldH4;
    line-height: 28px;
    margin-bottom: 16px;
  }

  &__list {
    padding: 0;
    list-style-type: none;
  }

  &__description {
    @include fontCapture;
    line-height: 20px;
    color: color(grey-dim);
  }

  &__list-item {
    position: relative;
    padding: 12px;
    border-radius: 8px;
    margin-top: 8px;
    background: color(white-light);
    height: 80px;

    &:first-child {
      margin-top: 8px;
    }

    &--active {
      .#{$block}__sub-title {
        color: color(mine-shaft);
      }

      .#{$block}__percent {
        opacity: 1;
      }
    }
  }

  &__button {
    width: 100%;
    margin-top: 24px;

    @include small-desktop {
      width: calc(50% - 12px);
    }
  }

  &__active-text {
    display: flex;
    gap: 5px;
    align-items: center;
  }

  &__check-circle {
    border-radius: 50%;
    width: 18px;
    height: 18px;
    color: color(white-light);
    background: color(green-txt);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__sub-title {
    @include fontBoldRegular;
    line-height: 24px;
    margin-bottom: 8px;
    color: color(grey-nobel);
  }

  &__percent {
    @include fontBoldH4;
    line-height: 28px;
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: color(white-light);
    background: color(pink-800);
    border-radius: 38px;
    width: 64px;
    height: 40px;
    opacity: 0.7;
  }

  &__text {
    height: 100%;
    padding-right: 64px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__button {
      height: 48px;
    }
  }
}
</style>
