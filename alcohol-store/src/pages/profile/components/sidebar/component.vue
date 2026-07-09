<template>
  <div :class="b()">
    <ProfileInfo />
    <ProfileLastOrders :class="b('mobile')" />
    <ProfileMenu />
  </div>
</template>

<script lang="ts" setup>
import { useStyle } from '~/shared/lib/style';
import { ProfileInfo } from '~/pages/profile/components/info';
import { ProfileMenu } from '~/pages/profile/components/menu';
import { ProfileLastOrders } from '~/pages/profile/components/last-orders';

const { b } = useStyle('profile-sidebar');
</script>

<style scoped lang="scss">
$block: 'profile-sidebar';

.#{$block} {
  @include small-desktop {
    max-width: 280px;
  }

  &__mobile {
    @include small-desktop {
      display: none;
    }
  }
}
</style>
