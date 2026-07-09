<template>
  <div :class="b()">
    <UiBreadcrumbs :list="getBreadCrumbs" />

    <UiContainer>
      <div :class="b('content')">
        <MobileAppInstallApp />
        <MobileAppCashBack />
        <MobileAppBenefits />
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { MobileAppBenefits } from '@/pages/mobile-app/components/366/app-benefits';
import { MobileAppCashBack } from '@/pages/mobile-app/components/366/cash-back';
import { UiContainer } from '@/shared/ui/blocks/container';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { MobileAppInstallApp } from '@/pages/mobile-app/components/366/install-app';
import { useStyle } from '@/shared/lib/style';

const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Мобильное приложение 36,6 - аптека в вашем смартфоне',
  },
]);

const { b } = useStyle('mobile-app-366');
</script>

<style scoped lang="scss">
$block: 'mobile-app-366';

.#{$block} {
  @include tablet {
    overflow: hidden;
  }

  &__content {
    position: relative;
    overflow: hidden;
    vertical-align: baseline;

    @include tablet {
      overflow: unset;
    }
  }
}
</style>
