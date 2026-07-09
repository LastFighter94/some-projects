<template>
  <div :class="b()">
    <HeaderCatalogLocationMobile />
    <HeaderCatalogListMobile />
    <UiButton
      :class="b('login-button')"
      :name="isAuthorized ? 'Выйти' : 'Войти или зарегистрироваться'"
      :size="BtnSizes.Expends"
      :color="BtnColors.GhostLavender"
      @click="
        isAuthorized ? logout() : authModalStore.setIsShowMobilePreLogic(true)
      "
    />
    <!-- мобильный -->
    <HeaderCatalogActionsMobile />
    <HeaderCatalogNavigationMobile />
    <HeaderCatalogBottomMobile />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import {
  HeaderCatalogListMobile,
  HeaderCatalogNavigationMobile,
  HeaderCatalogLocationMobile,
  HeaderCatalogActionsMobile,
  HeaderCatalogBottomMobile,
} from '~/features/header/catalog-mobile';
import { useAuthModalStore } from '~/entities/user/auth-modal-store.ts';
import { useUserStore } from '~/entities/user/store.ts';
import { routerName } from '~/router';

function logout() {
  useUserStore().clearUser();
  navigateTo({ name: routerName.INDEX });
}

const { b } = useStyle('header-catalog-mobile');

const authModalStore = useAuthModalStore();

const isAuthorized = computed(() => {
  return useUserStore().isAuthorized;
});
</script>

<style scoped lang="scss">
$block: 'header-catalog-mobile';

.#{$block} {
  position: fixed;
  top: 83px;
  width: 100%;
  z-index: 30;
  padding: 0 16px 24px;
  background-color: color(white);
  max-height: calc(100vh - 60px);
  overflow-y: auto;

  @include small-desktop {
    display: none;
  }

  &__login-button {
    margin-top: 10px;
  }
}
</style>
