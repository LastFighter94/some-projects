<template>
  <div :class="b(true)">
    <div :class="b('bonus-blocks-container')">
      <div :class="b('bonus-block')">
        <h1 v-if="info?.cardInfo.bonuses?.balance" :class="b('bonus-count')">
          {{ formatCurrencyByName(info?.cardInfo.bonuses?.balance, '') }}
          {{
            declensionOfNum(info?.cardInfo.bonuses?.balance, bonusDeclensions)
          }}
        </h1>
        <h1 v-else :class="b('bonus-count')">
          0 {{ $t('bonusProgram.ofBonuses') }}
        </h1>
        <div :class="b('info-card')">
          <p
            v-if="cardTitle"
            :class="
              b('level', {
                gold:
                  LevelsGz[cardTitle as keyof typeof LevelsGz] ===
                  LevelsGz.gold,
              })
            "
          >
            {{ $t('bonusProgram.level') }}:
            {{ LevelsGz[cardTitle as keyof typeof LevelsGz] }}
          </p>
          <p
            v-if="
              cardInfo &&
              LevelsGz.gold !== cardTitle &&
                info?.cardInfo.cardInfo.levelUp.toNextLevel
            "
            :class="b('level-remains')"
          >
            {{ info?.cardInfo.cardInfo.levelUp.toNextLevel }}
            {{
              declensionOfNum(
                info?.cardInfo.cardInfo.levelUp.toNextLevel,
                rubDeclensions,
              )
            }}
            {{ $t('pharmacy.toGoldLevel') }}
          </p>
        </div>
        <UiIcon
          v-if="cardTitle"
          :name="
            LevelsGz[cardTitle as keyof typeof LevelsGz] === LevelsGz.gold
              ? IconName.LOYALTY_CARD_GOLD_GZ
              : IconName.LOYALTY_CARD_LOW_PRICE_GZ
          "
          :class="b('card-low-price')"
          type="solid"
          is-filled
          height="74px"
          width="200px"
        />
      </div>
      <div :class="b('bonus-block')">
        <p :class="[b('regular-text'), b('barcode-text')]">
          {{ $t('bonusProgram.showBarcode') }}<br />
          {{ $t('bonusProgram.forPayBonuses') }}
        </p>
        <div :class="b('info-barcode')">
          <svg id="barcode" ref="barcodeEl" />
        </div>
      </div>
    </div>

    <div :class="b('e-checks-block')">
      <FormSwitcher
        :value="ereceiptSwitcherValue"
        @update:value="setEereceiptArgeement"
      />
      <p :class="b('checks-text')">{{ $t('bonusProgram.getElChecks') }}</p>
    </div>

    <div :class="b('switch-buttons')">
      <FormButton
        :class="b('switch-button', { active: activeTabIndex === 0 })"
        @click="switchTab(0)"
      >
        {{ $t('bonusProgram.aboutLevels') }}
      </FormButton>
      <FormButton
        :class="b('switch-button', { active: activeTabIndex === 1 })"
        @click="switchTab(1)"
      >
        {{ $t('bonusProgram.history') }}
      </FormButton>
    </div>

    <div :class="b('tabs-container')">
      <LoyaltyCardAboutLevels v-if="activeTabIndex === 0" />
      <LoyaltyCardHistoryTable v-if="activeTabIndex === 1" :history="history" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType, ref } from 'vue';
import JsBarcode from 'jsbarcode';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { FormSwitcher } from '@/shared/ui/form/switcher';
import { FormButton } from '@/shared/ui/form/button';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { LoyaltyCardHistoryTable } from '@/pages/loyalty-card/components/history-table';
import { LoyaltyCardAboutLevels } from '@/pages/loyalty-card/components/about-levels';
import { userApi, useUserStore } from '@/entities/user';
import { ILoyaltyCard, ILoyaltyCardHistory } from '@/entities/user/model';
import declensionOfNum from '@/shared/lib/declension-of-num';
import { formatCurrencyByName } from '@/shared/lib/formatter';
import {
  bonusDeclensions,
  LevelsGz,
  rubDeclensions,
} from '@/pages/loyalty-card/model';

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

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const barcodeEl = ref<HTMLElement | null>(null);

watch(
  () => props.info,
  () => {
    if (!isDefaultTheme && barcodeEl && props.info) generateBarcode();
  },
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

const generateBarcode = () => {
  if (props.info?.barcode) {
    JsBarcode(barcodeEl.value, props.info?.barcode, {
      format: 'EAN13',
      height: 38,
      width: 3,
      displayValue: true,
      fontSize: 10,
    });
  }
};

const userStore = useUserStore();

const ereceiptSwitcherValue = ref<boolean>(
  userStore.agremeents.ereceipt || false,
);
const activeTabIndex = ref<number>(0);

function setEereceiptArgeement(value: boolean) {
  ereceiptSwitcherValue.value = value;

  userApi.updateUserAgreements({
    ...userStore.agremeents,
    ereceipt: ereceiptSwitcherValue.value,
  });
}

function switchTab(index: number) {
  activeTabIndex.value = index;
}

const { b } = useStyle('loyalty-card-gz');
</script>

<style lang="scss" scoped>
$block: loyalty-card-gz;

.#{$block} {
  padding: 0;

  @include tablet {
    padding: 0 20px;
  }

  &__bonus-blocks-container {
    display: flex;
    gap: 16px;
    align-items: center;
    flex-direction: column;
    margin-bottom: 28px;

    @include tablet {
      flex-direction: row;
    }
  }

  &__bonus-block {
    position: relative;
    width: 100%;
    padding: 20px;
    border-radius: 12px;
    background: color(blue-gray-fon);
    height: auto;

    @include tablet {
      width: 50%;
      height: 221px;
    }

    @include desktop {
      height: 197px;
    }
  }

  &__e-checks-block {
    padding: 12px;
    border-radius: 12px;
    background: color(blue-gray-fon);
    display: flex;
    gap: 12px;
    align-items: center;
  }

  &__switch-buttons {
    display: flex;
    gap: 16px;
    margin: 38px 0 24px;
  }

  &__switch-button {
    background: color(special-bg);
    color: color(primary);

    @include hover {
      background: color(special-bg, 0.5) !important;
    }

    &--active {
      background: color(primary);
      color: color(white-light);

      @include hover {
        background: color(primary-hover) !important;
      }
    }
  }

  :deep(.form-button--theme--gz.form-button--size--medium) {
    @include fontMedRegular;
    line-height: 20px;
    padding: 11px 16px;
    border-radius: 8px;
    min-width: auto;
  }

  &__info-barcode,
  &__info-card {
    background: color(white-light);
    border-radius: 6px;
  }

  &__info-card {
    padding: 8px 12px;
  }

  &__info-barcode {
    display: flex;
    justify-content: center;
    padding: 8px 0;
    max-height: 86px;
  }

  &__bonus-barcode-icon {
    width: 100%;
    height: 74px;
    min-width: 138px;
  }

  &__tabs-container {
    margin-bottom: 40px;
  }

  &__regular-text {
    @include fontRegular;
    line-height: 24px;
  }

  &__barcode-text {
    @include fontCapture;
    line-height: 20px;
    margin-bottom: 16px;
    text-align: center;

    @include tablet {
      @include fontRegular;
      line-height: 24px;
    }
  }

  &__bonus-count {
    @include fontBoldH1Little;
    line-height: 44px;
    margin-bottom: 8px;
  }

  &__level {
    @include fontMedRegular;
    line-height: 24px;
    color: color(primary);

    &--gold {
      color: color(yellow-gold);
    }
  }

  &__level-remains {
    @include fontMedRegular;
    line-height: 24px;
  }

  &__card-low-price {
    position: absolute;
    right: 4px;
    bottom: 0;
    filter: drop-shadow(10px -5px 15px rgba(0, 0, 0, 0.25));
    width: 227px;
    height: 182px;
    display: none;

    @include desktop {
      display: block;
    }
  }

  &__checks-text {
    @include fontMedCapture;
    line-height: 20px;

    @include tablet {
      @include fontMedRegular;
      line-height: 24px;
    }
  }
}
</style>
