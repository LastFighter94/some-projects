<template>
  <div :class="b(true)">
    <h1 :class="b('title')">{{ $t('bringFriend.giveFriendDiscount') }}</h1>

    <div :class="b('content')">
      <div :class="b('block', { 'how-work': true })">
        <h2 :class="b('sub-title')">{{ $t('bringFriend.howItWork') }}</h2>
        <ul :class="b('list')">
          <li :class="b('list-item')">
            <div :class="b('count')">1</div>
            <div :class="b('text')">
              <h3 :class="b('list-item-title')">
                {{ $t('bringFriend.inviteFriend') }}
              </h3>
              <p :class="b('description')">
                {{ $t('bringFriend.promotionWork') }}
              </p>
            </div>
          </li>

          <li :class="b('list-item')">
            <div :class="b('count')">2</div>
            <div :class="b('text')">
              <h3 :class="b('list-item-title')">
                {{ $t('bringFriend.friendOrder') }}
              </h3>

              <p
                :class="b('description')"
                v-html="$t('bringFriend.friendGetDiscount')"
              />
            </div>
          </li>

          <li :class="b('list-item')">
            <div :class="b('count')">3</div>
            <div :class="b('text')">
              <h3 :class="b('list-item-title')">
                {{ $t('bringFriend.yourDiscount') }}
              </h3>

              <p :class="b('description')">
                {{ $t('bringFriend.whenFriendGetOrder') }}
              </p>
            </div>
          </li>
        </ul>
      </div>
      <div :class="b('block')">
        <h2 :class="b('sub-title')">{{ $t('bringFriend.myFriends') }}</h2>

        <p :class="b('description')">
          {{ $t('bringFriend.bonusesForFriendOrder') }}
        </p>

        <ul v-if="referralCodes.length" :class="b('list')">
          <li
            v-for="link in referralCodes"
            :key="link.id"
            :class="b('list-item', { 'my-friends': true })"
          >
            <UiIcon
              :name="IconName.PRESENT"
              width="40"
              height="40"
              :class="b('icon-present')"
              is-filled
              type="solid"
            />

            <div :class="b('text')">
              <p :class="b('phone')">+7 (ххх) ххх-xx-xx</p>
              <p :class="b('promo-text')">
                {{ $t('bringFriend.promoForDiscount') }}
              </p>
              <p :class="b('promo-text')">
                <span :class="b('promo-code')">{{ link.code }}</span>
                <UiIcon
                  :name="IconName.COPY"
                  width="24"
                  height="24"
                  :class="b('icon-copy')"
                  @click="copyPromo(link.code)"
                />
              </p>
            </div>
          </li>
        </ul>

        <div v-else :class="b('empty-list')">
          <UiIcon
            :name="IconName.PRESENT"
            width="40"
            height="40"
            :class="b('icon-present-grey')"
            is-filled
            type="solid"
          />
          <span :class="b('empty-text')">
            {{ $t('bringFriend.friendsWithoutOrders') }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { IReferralCode } from '@/entities/referral/model/server-model.ts';

const props = defineProps({
  referralCodes: {
    type: Array as PropType<IReferralCode[]>,
    default: () => [],
  },
});

function copyPromo(promoCode: string) {
  navigator.clipboard.writeText(promoCode);
}

const { b } = useStyle('bring-friend-tab');
</script>

<style scoped lang="scss">
$block: bring-friend-tab;

.#{$block} {
  &__title {
    @include fontBoldH4;
    line-height: 28px;
    margin-bottom: 24px;

    @include small-desktop {
      @include fontBoldH3;
      line-height: 32px;
    }
  }

  &__content {
    display: flex;
    gap: 24px;
    flex-direction: column;

    @include small-desktop {
      flex-direction: row;
    }
  }

  &__block {
    padding: 12px 16px;
    border-radius: 12px;
    width: 100%;
    height: fit-content;

    &--how-work {
      background: color(grey-wild-sand);
    }

    @include small-desktop {
      width: calc(50% - 12px);
    }
  }

  &__sub-title {
    @include fontBoldH4;
    line-height: 28px;
    margin-bottom: 16px;
  }

  &__list {
    padding: 0;
    list-style-type: none;
  }

  &__list-item {
    display: flex;
    gap: 12px;
    padding: 12px;
    border-radius: 8px;
    margin-bottom: 8px;
    background: color(white-light);

    &:last-child {
      margin-bottom: 0;
    }

    &--my-friends {
      background: color(grey-wild-sand);
      margin: 8px 0 0 0;
    }
  }

  &__count {
    @include fontBoldRegular;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: color(white-light);
    background: color(pink-800);
    width: 32px;
    height: 32px;
    flex-shrink: 0;
  }

  &__list-item-title {
    @include fontBoldH4;
    line-height: 28px;
    margin-bottom: 4px;
    color: color(mine-shaft);
  }

  &__description {
    @include fontCapture;
    line-height: 20px;
    color: color(grey-dim);
  }

  &__phone {
    @include fontRegular;
    line-height: 24px;
    color: color('grey-nobel');
    margin-bottom: 8px;
  }

  &__promo-text {
    @include fontBoldRegular;
    line-height: 24px;
    color: color(mine-shaft);
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    gap: 8px;

    &:last-child {
      margin: 0;
    }
  }

  &__icon-copy {
    color: color(mine-shaft);

    @include hover {
      cursor: pointer;
      color: color(secondary);
    }
  }

  &__icon-present {
    color: color(pink-800);
  }

  &__icon-present-grey {
    color: color(grey-dark-silver);
  }

  &__empty-list {
    width: 100%;
    height: 64px;
    padding: 12px;
    display: flex;
    gap: 12px;
    align-items: center;
    border-radius: 12px;
    background: color(grey-wild-sand);
    margin-top: 8px;
  }

  &__empty-text {
    @include fontRegular;
    line-height: 24px;
    color: color(grey-dim);
  }
}
</style>
