<template>
  <UserLayout
    :page-title="$t('menu.bringFriend')"
    center-block-max-width="none"
    :is-bordered-gz="false"
  >
    <template #default>
      <div :class="b(true)">
        <PromoBlock :referral="referral" />

        <div :class="b('switch-buttons')">
          <FormButton
            :class="
              b('button', { active: activeSwitch === switchLabels.bringFriend })
            "
            :style-type="ButtonStyle.BORDER"
            @click="changeSwitch(switchLabels.bringFriend)"
          >
            {{ $t('bringFriend.bringFriend') }}
          </FormButton>

          <FormButton
            :class="
              b('button', { active: activeSwitch === switchLabels.myDiscounts })
            "
            :style-type="ButtonStyle.BORDER"
            :disabled="isDisabledMyDiscounts"
            @click="changeSwitch(switchLabels.myDiscounts)"
          >
            {{ $t('bringFriend.myDiscounts') }}
          </FormButton>
        </div>

        <BringFriendTab
          v-if="activeSwitch === switchLabels.bringFriend"
          :referral-codes="referralCodes"
        />
        <MyDiscountTab v-else :referral-tier="referralTier" />
      </div>
    </template>
  </UserLayout>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { UserLayout } from '@/features/user/layout';
import { useStyle } from '@/shared/lib/style';
import { PromoBlock } from '@/pages/bring-friend/components/promo-block';
import { ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { switchLabels } from '@/pages/bring-friend/model';
import { BringFriendTab } from '@/pages/bring-friend/components/bringFriendTab';
import { MyDiscountTab } from '@/pages/bring-friend/components/myDiscountTab';
import {
  IReferralCode,
  IReferralFromServer,
  IReferralTier,
} from '@/entities/referral/model/server-model.ts';
import { referralApi } from '@/entities/referral/api.ts';

const activeSwitch = ref<switchLabels>(switchLabels.bringFriend);
const referral = ref<IReferralFromServer | null>(null);
const referralCodes = ref<IReferralCode[]>([]);
const referralTier = ref<IReferralTier | null>(null);
const isDisabledMyDiscounts = ref<boolean>(false);

onMounted(async () => {
  referral.value = await referralApi.getReferral();
  referralCodes.value = await referralApi.getAllReferralCodes();
  referralTier.value = await referralApi.getReferralTier();

  isDisabledMyDiscounts.value = referralTier.value?.refProgramOver || false;
});

function changeSwitch(label: switchLabels) {
  activeSwitch.value = label;
}

const { b } = useStyle('bring-friend');
</script>

<style scoped lang="scss">
$block: bring-friend;

.#{$block} {
  margin-bottom: 40px;

  &__switch-buttons {
    display: flex;
    gap: 12px;
    align-items: center;
    margin: 24px 0;
  }

  &__button {
    @include fontCapture;
    line-height: 20px;
    border-color: color(grey-dark-silver);
    color: color(black-dark);
    padding: 6px 12px !important;

    &--active {
      border-color: color(primary);
      color: color(primary);
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__button {
      border: none;
      background: color(special-bg);
      color: color(primary);
      padding: 10px 16px !important;

      @include hover {
        color: color(primary);
      }

      &--active {
        color: color(white-light);
        background: color(primary);

        @include hover {
          color: color(white-light);
        }
      }

      &:disabled {
        pointer-events: none;
      }
    }
  }
}
</style>
