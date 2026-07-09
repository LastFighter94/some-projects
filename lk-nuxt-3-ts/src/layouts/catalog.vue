<template>
  <ClientOnly>
    <div :class="b()">
      <LayoutMenuDesktop :class="b('desktop')" :width="menuWidth" />

      <LayoutHeaderMobile :class="b('mobile')" />

      <div :class="b('desktop-content-wrapper')">
        <LayoutHeaderDesktop :class="b('desktop')" />

        <div :class="b('content-data')">
          <slot />
        </div>
      </div>

      <LayoutMenuMobile :class="b('mobile')" />
    </div>

    <UiModal
      v-model="isSubscriptionStopModalOpen"
      is-first-overlay
      @close-all="isSubscriptionStopModalOpen = false"
    >
      <template #content>
        <LogoutModal />
      </template>
      <template #buttons>
        <div :class="b('footer-buttons')">
          <UiButton
            :color="BtnColors.Outline"
            :name="rL.text.cancel"
            @click="isSubscriptionStopModalOpen = false"
          />

          <UiButton
            :color="BtnColors.Primary"
            :name="rL.text.exit"
            @click="globalStore.logout()"
          />
        </div>
      </template>
    </UiModal>
  </ClientOnly>
</template>

<script setup lang="ts">
import { watch } from 'vue';
import { LayoutHeaderDesktop } from '~/layouts/components/catalog/desktop/header';
import { LayoutMenuDesktop } from '~/layouts/components/catalog/desktop/menu';
// import { useDevice } from '~/shared/lib/useDevice';
import { useStyle } from '~/shared/lib/style.ts';
import { LayoutHeaderMobile } from '~/layouts/components/catalog/mobile/header';
import { LayoutMenuMobile } from '~/layouts/components/catalog/mobile/menu';
import { LogoutModal } from '~/layouts/components/log-out-modal';
import { UiModal } from '~/shared/ui/modal';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { rL } from '~/shared/locale/ru.ts';
import { UiButton } from '~/shared/ui/button';
// import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
// import { routerName } from '~/router/model.ts';

const menuWidth = '288px';

const { b } = useStyle('catalog-layout');

// const { isMobile } = useDevice();

const isSubscriptionStopModalOpen = ref(false);

const globalStore = useGlobalStore();

watch(
  () => globalStore.getIsLogoutModalOpen,
  () => {
    isSubscriptionStopModalOpen.value = true;
  },
);

// todo - public/middleware
// if (!globalStore.getTokenValue) {
//   navigateTo({ name: routerName.HOME });
// }
</script>

<style scoped lang="scss">
$block: 'catalog-layout';

.#{$block} {
  display: flex;
  background-color: color('bg-neutral-subtle');
  flex-direction: column;
  padding: 0 12px;
  gap: 16px;
  position: relative;
  min-height: 100dvh;
  overflow-x: hidden;

  @include tablet {
    display: flex;
    width: 100vw;
    min-height: 100vh;
    background-color: color('bg-menu');
    gap: unset;
    padding: 0;
    flex-direction: row;
  }

  &__desktop-content-wrapper {
    @include tablet {
      background-color: color('bg-base');
      margin-top: 8px;
      margin-right: 8px;
      border-top-left-radius: 32px;
      border-top-right-radius: 32px;
      position: relative;
      margin-left: v-bind(menuWidth); // ширина меню
      width: calc(100% - v-bind(menuWidth));
    }
  }

  &__content-data {
    word-break: break-all;
    height: calc(100% - 72px);

    @include tablet {
      padding: 24px;
    }
  }

  &__mobile {
    display: flex;

    @include tablet {
      display: none;
    }
  }

  &__desktop {
    display: none;

    @include tablet {
      display: flex;
    }
  }

  &__footer-buttons {
    display: flex;
    justify-content: space-between;
    gap: 12px;

    > button {
      flex: 1;
    }
  }
}
</style>
