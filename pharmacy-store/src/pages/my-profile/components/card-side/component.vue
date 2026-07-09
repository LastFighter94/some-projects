<template>
  <div :class="b(true)" :style="{ padding: '20px 0' }">
    <h1 :class="b('card-side-title')">{{ $t('profile.myCardClub') }}</h1>

    <div :class="b('card')">
      <UiIcon
        :name="IconName.CARD_LOGO_366"
        width="104"
        height="24"
        :class="b('icon-card-logo')"
      />
      <div :class="b('card-level')">{{ myCard.level }}</div>
      <div :class="b('rating-container')">
        <UiIcon
          v-for="index in defaultHeartsCount"
          :key="index"
          :name="index <= myCard.rating ? IconName.HEART : IconName.HEART_V2"
          width="13"
          height="13"
          :class="b('icon-card-logo')"
        />
      </div>
    </div>

    <p :class="b('sub-title')">{{ $t('profile.activeBonuses') }}</p>

    <ul :class="b('bonus-list')">
      <li
        v-for="(bonusItem, index) in myCard.bonuses"
        :key="index"
        :class="b('bonus-info')"
      >
        <UiIcon
          v-if="bonusItem.onFire"
          :name="IconName.FLAME"
          width="20"
          height="20"
          :class="b('icon-flame')"
        />
        <span :class="b('bonus-count')">
          {{ bonusItem.count }} {{ $t('profile.bonuses') }}
        </span>
        <span v-if="bonusItem.endDate">
          {{ $t('profile.willBurned') }} {{ bonusItem.endDate }}
        </span>
        <span v-if="bonusItem.discount">
          ({{ $t('profile.discount') }} {{ bonusItem.discount }}
          {{ $t('profile.rub') }})
        </span>
      </li>
    </ul>

    <p :class="b('sub-title')">{{ $t('profile.cardLevel') }}</p>
    <p>
      <span :class="b('text-bold')">{{ myCard.level }}</span>
      {{ $t('profile.validUntil') }} {{ myCard.levelEndDate }}
    </p>
    <p :class="b('card-level-remain-info')">
      <span :class="b('text-bold')">
        {{ $t('profile.left') }} {{ myCard.remainsRub }} &#8381;
        {{ $t('profile.forLevel') }}
        <span
          :class="b('next-level-name')"
          :style="{ color: myCard.nextLevelColor }"
        >
          {{ myCard.nextLevel }}
        </span>
      </span>
    </p>

    <p :class="b('sub-title')">{{ $t('profile.cardNumber') }}</p>
    <p :class="b('card-number')">{{ myCard.cardNumber }}</p>

    <p v-if="myCard.importantItem" :class="b('sub-title')">
      {{ $t('profile.importantProduct') }}
    </p>
    <NuxtLink
      :to="routerPath.productId(myCard.importantItem.productId)"
      :class="b('important-item-link')"
    >
      {{ myCard.importantItem.name }}
    </NuxtLink>
    <p :class="b('sub-title')">
      {{ $t('profile.canChangeProduct') }}
      {{ myCard.importantItem.dateForChange }}
    </p>

    <p :class="b('apple-wallet-text')">
      <UiIcon
        :name="IconName.WALLET"
        width="62"
        height="28"
        :class="b('icon-wallet')"
        is-filled
      />
      - {{ $t('profile.addToAppleWallet') }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { IconName, UiIcon } from '@/shared/ui/icon';
import { myCard } from '@/pages/my-profile/components/card-side/model';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';

const defaultHeartsCount = 4;
const { b } = useStyle('profile-card');
</script>

<style scoped lang="scss">
$block: profile-card;

.#{$block} {
  &__card-side-title {
    @include fontRegularH3;
    margin-bottom: 20px;
  }

  &__card {
    position: relative;
    width: 280px;
    height: 180px;
    padding: 18px;
    border-radius: 16px;
    box-shadow: 0 4px 4px 0 rgba(0, 0, 0, 0.25);
    background: color(light-blue);
    margin-bottom: 20px;
  }

  &__sub-title {
    @include fontRegular;
    color: color(grey-dim);
  }

  &__bonus-info {
    @include fontRegular;
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__bonus-list {
    list-style: none;
    padding: 0;
    margin-bottom: 22px;
  }

  &__icon-flame {
    color: color(secondary);
  }

  &__bonus-count {
    @include fontBoldRegular;
  }

  &__icon-card-logo {
    color: color(primary);
  }

  &__card-number {
    @include fontBoldRegular;
    margin-bottom: 20px;
  }

  &__card-level {
    @include fontBoldCapture;
    position: absolute;
    bottom: 13px;
    left: 18px;
    color: color(primary);
  }

  &__rating-container {
    position: absolute;
    right: 18px;
    bottom: 18px;
    display: flex;
  }

  &__text-bold {
    @include fontBoldRegular;
  }

  &__card-level-remain-info {
    margin-bottom: 20px;
  }

  &__next-level-name {
    text-transform: capitalize;
  }

  &__important-item-link {
    @include fontBoldRegular;
    color: color(primary);
    margin-bottom: 4px;
    text-decoration: none;

    @include hover {
      color: color(secondary);
    }
  }

  &__icon-wallet {
    cursor: pointer;
  }

  &__apple-wallet-text {
    display: flex;
    margin-top: 28px;
    align-items: center;
    gap: 4px;
  }
}
</style>
