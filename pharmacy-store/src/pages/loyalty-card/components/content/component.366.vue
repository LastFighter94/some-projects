<template>
  <div
    v-if="info"
    :class="
      b(true, {
        green: info.cardLevel === '2',
        blue: info.cardLevel === '3',
        black: info.cardLevel === '4',
      })
    "
  >
    <div :class="b('bonus-block')">
      <div :class="b('bonus-block-side')">
        <p v-if="info?.cardInfo.bonuses" :class="b('bonus-count')">
          {{ formatCurrencyByName(info?.cardInfo.bonuses?.balance, '') }}
          {{
            declensionOfNum(info?.cardInfo.bonuses?.balance, bonusDeclensions)
          }}
        </p>
        <p :class="b('bonus-card-number')">
          {{ $t('bonusProgram.number') }} {{ info?.barcode }}
        </p>
      </div>

      <div :class="b('bg-icons')">
        <UiIcon
          :name="IconName.EMPTY_HEART"
          :class="b('heart-bg-icon')"
          is-filled
          height="170px"
          width="170px"
        />

        <UiIcon
          :name="IconName.BONUS_BLOCK_BG"
          :class="b('bonus-bg-icon')"
          type="solid"
          is-filled
          height="200px"
          width="200px"
        />

        <UiIcon
          :name="IconName.EMPTY_HEART"
          :class="b('heart-bg-icon', { right: true })"
          is-filled
          height="170px"
          width="170px"
        />
      </div>

      <div :class="b('bonus-block-side')" />
    </div>

    <div :class="b('e-checks-block')">
      <FormSwitcher
        :value="ereceiptSwitcherValue"
        @update:value="setEereceiptArgeement"
      />
      <p :class="b('regular-text')">{{ $t('bonusProgram.getElChecks') }}</p>
    </div>

    <div :class="b('container-change-order')">
      <div :class="b('history-container')">
        <LoyaltyCardHistoryAccordion :history="history" />
      </div>

      <div :class="b('level-text-container')">
        <p :class="[b('text-line'), b('regular-text')]">
          {{ $t('bonusProgram.yourLevel') }}:
          <span :class="[b('bold-text'), b('first-letter-up')]">
            {{ cardTitle }}
          </span>
        </p>
        <p
          v-if="cardTitle.toLowerCase() !== Levels.BLACK.toLowerCase()"
          :class="[b('text-line'), b('regular-text')]"
        >
          {{ $t('bonusProgram.left') }}:
          <span
            v-if="cardInfo && cardInfo.levelUp.toNextLevel"
            :class="b('bold-text')"
          >
            {{ info?.cardInfo.cardInfo.levelUp.toNextLevel }}
            {{
              declensionOfNum(
                info?.cardInfo.cardInfo.levelUp.toNextLevel as number,
                rubDeclensions,
              )
            }}
          </span>
          {{ $t('bonusProgram.toLevel') }}:
          <span :class="b('bold-text')">{{ getNextLevel() }}</span>
        </p>
      </div>
    </div>

    <div :class="b('progress-bar-container')">
      <div :class="b('progress-empty-line')">
        <div
          :class="b('progress-line')"
          :style="{
            width: `${
              levels.findIndex(
                (level) => level.name.toLowerCase() === cardTitle.toLowerCase(),
              ) * 33.33
            }%`,
          }"
        />
      </div>

      <div :class="b('progress-bar')">
        <div
          v-for="(level, index) in levels"
          :key="level.name"
          :class="b('progress-bar-point')"
        >
          <div
            :class="[
              b('point'),
              levels.findIndex(
                (lvl) => cardTitle.toLowerCase() === lvl.name.toLowerCase(),
              ) >= index
                ? b('active-point')
                : '',
            ]"
          >
            +
          </div>
          <p :class="b('progress-bar-label')">{{ level.name }}</p>
        </div>
      </div>
    </div>

    <LoyaltyCardAccordion />

    <LoyaltyCardImportantProduct
      v-if="info?.cardInfo?.importantProduct"
      :product-id="info.cardInfo.importantProduct.productId"
      :date-new-product="info.cardInfo.importantProduct.dateTo"
    />
  </div>
</template>

<script setup lang="ts">
import { PropType, ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { FormSwitcher } from '@/shared/ui/form/switcher';
import {
  Levels,
  levels,
  rubDeclensions,
  bonusDeclensions,
} from '@/pages/loyalty-card/model';
import { LoyaltyCardHistoryAccordion } from '@/pages/loyalty-card/components/history-accordion';
import { LoyaltyCardAccordion } from '@/pages/loyalty-card/components/bonus-cards-accordion';
import { LoyaltyCardImportantProduct } from '@/pages/loyalty-card/components/important-product';
import { userApi, useUserStore } from '@/entities/user';
import { ILoyaltyCard, ILoyaltyCardHistory } from '@/entities/user/model';
import declensionOfNum from '@/shared/lib/declension-of-num';
import { formatCurrencyByName } from '@/shared/lib/formatter';

const props = defineProps({
  info: {
    type: Object as PropType<ILoyaltyCard | null>,
    default: () => null,
  },
  history: {
    type: Object as PropType<ILoyaltyCardHistory | null>,
    default: () => null,
  },
});

const userStore = useUserStore();

const ereceiptSwitcherValue = ref<boolean>(
  userStore.agremeents.ereceipt || false,
);

const cardInfo = computed(() => {
  return props.info?.cardInfo?.cardInfo || null;
});

const cardTitle = computed(() => {
  if (!cardInfo.value) {
    return '';
  }

  return cardInfo.value.title?.text || '';
});

function setEereceiptArgeement(value: boolean) {
  ereceiptSwitcherValue.value = value;

  userApi.updateUserAgreements({
    ...userStore.agremeents,
    ereceipt: ereceiptSwitcherValue.value,
  });
}

function getNextLevel(): Levels | null {
  const currentIndex = levels.findIndex(
    (level) => level.name === cardTitle.value,
  );
  return levels[currentIndex + 1].name;
}

const { b } = useStyle('loyalty-card-366');
</script>

<style lang="scss" scoped>
$block: loyalty-card-366;

.#{$block} {
  &__bonus-block {
    position: relative;
    padding: 32px 40px;
    background: color(light-blue);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: 20px;
    margin-bottom: 24px;
    flex-direction: column;

    @include tablet {
      flex-direction: row;
    }
  }

  &__bg-icons {
    position: absolute;
    height: 100%;
    width: 100%;
    max-width: 550px;
    overflow: visible;
  }

  &__bonus-bg-icon {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 0;
    height: 200px;
    width: 200px;
    color: color('lighter-blue');
  }

  &__bonus-block-side {
    height: 90px;
    z-index: 1;

    &:first-child {
      width: 100%;
      border-right: none;
      border-bottom: 1px solid color(night-blue);

      @include tablet {
        width: 50%;
        border-bottom: none;
        border-right: 1px solid color(night-blue);
      }
    }

    &:last-child {
      width: 50%;
      display: none;
    }

    @include tablet {
      &:last-child {
        display: block;
      }
    }
  }

  &__bonus-count {
    @include fontH1;
    line-height: 48px;
  }

  &__bonus-card-number {
    @include fontRegular;
    line-height: 24px;
  }

  &__bonus-count,
  &__bonus-card-number {
    padding-left: 0;
    color: color(primary);

    @include tablet {
      padding-left: 20px;
    }
  }

  &__e-checks-block {
    border-radius: 20px;
    background: color(sky-blue);
    padding: 12px;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 12px;
  }

  :deep(.ui-accordion__header) {
    padding-left: 0;
    justify-content: space-between;

    @include tablet {
      justify-content: flex-start;
    }
  }

  :deep(.ui-accordion__body) {
    padding-left: 0;
  }

  :deep(.ui-accordion__header) {
    width: 100%;

    @include tablet {
      width: fit-content;
    }
  }

  &__regular-text {
    @include fontCapture;
    line-height: 20px;

    @include tablet {
      @include fontRegular;
      line-height: 24px;
    }
  }

  &__text-line {
    margin-bottom: 8px;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__bold-text {
    @include fontBoldCapture;
    line-height: 19px;

    @include tablet {
      @include fontBoldRegular;
      line-height: 24px;
    }
  }

  &__progress-bar-container {
    display: none;
    position: relative;
    width: 100%;
    margin: 34px 0;

    @include tablet {
      display: block;
    }
  }

  &__progress-bar {
    height: 6px;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
  }

  &__progress-bar-point {
    position: relative;
    top: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    &:first-child {
      align-items: flex-start;
    }

    &:last-child {
      align-items: flex-end;
    }
  }

  &__point {
    font-size: 32px;
    padding-bottom: 3px;
    font-weight: 500;
    width: 20px;
    height: 20px;
    background: color(grey-whisper);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: color(white-light);
    flex-shrink: 0;
  }

  &__active-point {
    background: color(primary);
  }

  &__progress-bar-label {
    @include fontRegular;
    line-height: 24px;
  }

  &__first-letter-up {
    text-transform: capitalize;
  }

  &__progress-line {
    height: 6px;
    background: color(primary);
  }

  &__progress-empty-line {
    position: absolute;
    top: 50%;
    left: 0;
    transform: translateY(-50%);
    background: color(grey-whisper);
    width: 100%;
    height: 6px;
  }

  &__heart-bg-icon {
    display: none;
  }

  &__container-change-order {
    display: flex;
    flex-direction: column;
  }

  &__history-container {
    order: 2;

    @include tablet {
      order: 1;
    }
  }

  &__level-text-container {
    order: 1;

    @include tablet {
      order: 2;
    }
  }

  &--green {
    .#{$block}__bonus-block {
      background: color('shamrock');
    }

    .#{$block}__bonus-count,
    .#{$block}__bonus-card-number {
      color: color('white-light');
    }

    .#{$block}__bonus-block-side {
      &:first-child {
        border-bottom: 1px solid color('white-light');

        @include tablet {
          border-bottom: none;
          border-right: 1px solid color('white-light');
        }
      }
    }

    .#{$block}__active-point {
      background: color('shamrock');
    }

    .#{$block}__progress-line {
      background: color('shamrock');
    }

    .#{$block}__bonus-bg-icon {
      color: color('white-light');
    }
  }

  &--blue {
    .#{$block}__bonus-block {
      background: color('shakespeare');
    }

    .#{$block}__bonus-count,
    .#{$block}__bonus-card-number {
      color: color('white-light');
    }

    .#{$block}__bonus-block-side {
      &:first-child {
        border-bottom: 1px solid color('white-light');

        @include tablet {
          border-bottom: none;
          border-right: 1px solid color('white-light');
        }
      }
    }

    .#{$block}__active-point {
      background: color('shakespeare');
    }

    .#{$block}__progress-line {
      background: color('shakespeare');
    }

    .#{$block}__bonus-bg-icon {
      color: color('white-light');
    }
  }

  &--black {
    .#{$block}__bonus-block {
      overflow: visible;
      background: color('mine-shaft');
    }

    .#{$block}__bonus-count,
    .#{$block}__bonus-card-number {
      color: color('gold');
    }

    .#{$block}__bonus-block-side {
      &:first-child {
        border-bottom: 1px solid color('gold');

        @include tablet {
          border-bottom: none;
          border-right: 1px solid color('gold');
        }
      }
    }

    .#{$block}__active-point {
      background: color('mine-shaft');
    }

    .#{$block}__progress-line {
      background: color('mine-shaft');
    }

    .#{$block}__bonus-bg-icon {
      display: none;
      color: color('white-light');

      @include tablet {
        display: block;
      }
    }

    .#{$block}__heart-bg-icon {
      display: block;
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      z-index: -1;
      color: color('mine-shaft');
      opacity: 1;
      width: 230px;
      height: 230px;

      @include tablet {
        display: block;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        color: color('white-light');
        opacity: 0.1;
        z-index: 0;
        width: 170px;
        height: 170px;
      }

      &--right {
        display: block;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        width: 230px;
        height: 230px;
        color: color('white-light');
        z-index: 0;
        opacity: 0.1;

        @include tablet {
          display: block;
          left: auto;
          right: 0;
          transform: translateY(-50%);
          z-index: 0;
          width: 170px;
          height: 170px;
        }
      }
    }
  }
}
</style>
