<template>
  <div :class="b()">
    <ProfileLastOrders :class="b('desktop')" />
    <div :class="b('all-data')">
      <div :class="b('block-col')">
        <ProfileMyDetails />
        <ProfileMyAddress />
      </div>
      <div :class="b('block-col')">
        <ProfileMyOrganizations />
        <ProfileLoyaltyProgram />
        <ProfileFavorites />
      </div>
    </div>
    <ProfileGiveFeedback />
  </div>
</template>

<script lang="ts" setup>
import { useStyle } from '~/shared/lib/style';
import { ProfileLastOrders } from '~/pages/profile/components/last-orders';
import { ProfileLoyaltyProgram } from '~/pages/profile/components/loyalty-program';
import { ProfileMyDetails } from '~/pages/profile/components/my-details';
import { ProfileMyAddress } from '~/pages/profile/components/my-address';
import { ProfileMyOrganizations } from '~/pages/profile/components/my-organizations';
import { ProfileFavorites } from '~/pages/profile/components/favorites';
import { ProfileGiveFeedback } from '~/pages/profile/components/give-feedback';

const { b } = useStyle('profile-widget');
</script>

<style scoped lang="scss">
$block: 'profile-widget';

.#{$block} {
  width: 100%;
  max-width: 1040px;

  &__desktop {
    display: none;

    @include small-desktop {
      display: block;
    }
  }

  &__order-id {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__chip {
    margin-top: 8px;

    @include small-desktop {
      margin-top: 6px;
    }
  }

  &__all-data {
    gap: 16px;

    @include small-desktop {
      display: flex;
      flex-direction: column;
    }

    @include desktop {
      display: flex;
      flex-direction: row;
    }
  }

  &__block-col {
    display: flex;
    flex-direction: column;
    gap: 16px;
    flex: 1;
  }
}
</style>
