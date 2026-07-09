<template>
  <header :class="b(true, { 'header-fixed': checkScroll })">
    <HeaderLine
      @open-region-modal="isRegionAndGetMethodModalOpened = true"
      @open-favorite-modal="isFavoriteModalOpened = true"
    />

    <div :class="b('main-header')">
      <UiContainer>
        <div :class="b('content')">
          <div :class="b('left')">
            <div :class="b('mobile-catalog')" @click="openCatalog">
              <div
                :class="
                  b('mobile-burger', { 'catalog-opened': isCatalogOpened })
                "
              >
                <span />
              </div>
            </div>
            <NuxtLink :to="routerPath.index()">
              <img
                v-if="isLotTheme"
                :class="b('logo')"
                src="/header/lot/logo.png"
                alt="Logo"
              />
              <UiIcon
                v-else
                :class="b('logo')"
                :name="IconName.LOGO_GZ"
                is-filled
              />
            </NuxtLink>
          </div>
          <FormButton :class="b('catalog-button')" @click="openCatalog">
            <div :class="b('burger', { 'catalog-opened': isCatalogOpened })">
              <span />
            </div>
            <p :class="b('catalog-burger-text')">Каталог</p>
          </FormButton>

          <HeaderSearch
            :default-value="defaultValue"
            :class="b('search')"
            @submit="onSearch"
          />

          <HeaderSearchMobile
            v-if="isVisibleMobileSearch"
            @close="isVisibleMobileSearch = false"
            @submit="onSearch"
          />

          <HeaderUserAction
            @toggle-search="isVisibleMobileSearch = true"
            @open-sign-in-modal="isSignInModalOpened = true"
          />

          <Transition name="slide-fade">
            <HeaderCatalog
              v-show="isCatalogOpened"
              @close="closeCatalog"
              @click.stop
            >
              <HeaderSidebar
                @on-mouseenter="onMouseenter"
                @open-region-modal="isRegionModalOpened = true"
                @open-sign-in-modal="isSignInModalOpened = true"
                @close-catalog="closeCatalog"
              />
              <template v-for="(data, index) in menuItems" :key="index">
                <HeaderCatalogContent
                  v-show="hoveredItem && data.name === hoveredItem.name"
                  :data="data"
                  @close-catalog="closeCatalog"
                />
              </template>
            </HeaderCatalog>
          </Transition>
        </div>

        <div :class="b('location')">
          <HeaderLocation
            @open-region-modal="isRegionAndGetMethodModalOpened = true"
          />
        </div>
      </UiContainer>
    </div>
  </header>

  <SelectRegionModal
    v-if="isRegionModalOpened"
    v-model:show="isRegionModalOpened"
  />

  <SignInModal v-if="isSignInModalOpened" v-model:show="isSignInModalOpened" />

  <SelectRegionAndGetMethodModal
    v-if="isRegionAndGetMethodModalOpened"
    v-model:show="isRegionAndGetMethodModalOpened"
    @open-region-modal="isRegionModalOpened = true"
  />
</template>

<script setup lang="ts">
import { RouteLocationRaw, Router } from 'vue-router';
import { useRouter, navigateTo, useRuntimeConfig } from 'nuxt/app';
import {
  defineAsyncComponent,
  nextTick,
  ref,
  onMounted,
  onBeforeUnmount,
} from 'vue';
import { useStyle } from '@/shared/lib/style';
import { HeaderSearch } from '@/features/header/search';
import { HeaderSearchMobile } from '@/features/header/search-mobile';
import { routerPath } from '@/router';
import { CatalogPageQueryKey } from '@/entities/catalog';
import { HeaderLine } from '@/features/header/line';
import { UiContainer } from '@/shared/ui/blocks/container';
import { HeaderUserAction } from '@/features/header/user-action';
import { FormButton } from '@/shared/ui/form/button';
import { HeaderCatalog } from '@/features/header/catalog';
import { HeaderSidebar } from '@/features/header/sidebar';
import { HeaderCatalogContent } from '@/features/header/content';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { lockBodyScroll, unlockBodyScroll } from '@/shared/lib/lock-scroll';
import { MenuItem } from '@/features/header/catalog/model';
import { getMenuItems } from '@/features/header/catalog/menu-items';
import { THEME } from '@/shared/lib/theme';
import emitter from '@/utils/globalEventEmitter';
import { HeaderLocation } from '@/features/header/location';
import { useFavoriteStore } from '@/entities/favorite/store.ts';

const SelectRegionModal = defineAsyncComponent(
  () => import('@/features/city/select-region-modal/component.vue'),
);

const SignInModal = defineAsyncComponent(
  () => import('@/features/user/authorization-modal/component.vue'),
);

const SelectRegionAndGetMethodModal = defineAsyncComponent(
  () => import('@/features/header/region-get-method-modal/component.vue'),
);

const {
  public: { theme, isLotTheme },
} = useRuntimeConfig();

const favoriteStore = useFavoriteStore();

const router: Router = useRouter();
const currentQuery = router.currentRoute.value.query;
const searchKey = CatalogPageQueryKey.text;
let defaultValue = '';

const isCatalogOpened = ref(false);
const isVisibleMobileSearch = ref(false);
const isRegionModalOpened = ref(false);
const isRegionAndGetMethodModalOpened = ref(false);
const isSignInModalOpened = ref(false);
const isFavoriteModalOpened = ref(false);
const menuItems = getMenuItems(theme as THEME);
const hoveredItem = ref<MenuItem>(menuItems[0]);
const checkScroll = ref(false);

onMounted(async () => {
  window.addEventListener('click', onWindowClicked);
  window.addEventListener('scroll', handlerScroll);
  emitter.on('HeaderSearchModalOpen', headerSearchModalOpen);
  handlerScroll();

  await favoriteStore.waitInitializeStore();
});

onBeforeUnmount(() => {
  window.removeEventListener('click', onWindowClicked);
  window.removeEventListener('scroll', handlerScroll);
});

const handlerScroll = () => {
  checkScroll.value = window.scrollY >= 41 || isCatalogOpened.value;
};

const closeCatalog = () => {
  unlockBodyScroll();

  nextTick(() => {
    isCatalogOpened.value = false;
    unlockBodyScroll();
  });
};

const onMouseenter = (data: MenuItem) => {
  hoveredItem.value = data;
};

const openCatalog = (e: MouseEvent) => {
  e.stopPropagation();
  isCatalogOpened.value = !isCatalogOpened.value;

  if (!isCatalogOpened.value) {
    unlockBodyScroll();
  } else {
    lockBodyScroll();
  }
};

const onSearch = (route: RouteLocationRaw) => {
  navigateTo(route);
};

if (
  searchKey in currentQuery &&
  currentQuery[searchKey] &&
  !Array.isArray(currentQuery[searchKey])
) {
  defaultValue = currentQuery[searchKey];
}

const headerSearchModalOpen = (isOpen: boolean) => {
  isVisibleMobileSearch.value = isOpen;
};

const { b } = useStyle('header-gz');

function onWindowClicked() {
  if (isCatalogOpened.value) {
    isCatalogOpened.value = false;
    unlockBodyScroll();
  }
}
</script>

<style scoped lang="scss">
$block: 'header-gz';

.#{$block} {
  @include fontH4;
  border-bottom: 1px solid color(grey-concrete);
  position: sticky;
  top: 0;
  background-color: white;
  z-index: 30;

  @include small-desktop {
    box-shadow: none;
    position: relative;
    height: 128px;
  }

  &--header-fixed {
    .header-gz__main-header {
      @include small-desktop {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        background: color(white-light);
        border-bottom: 1px solid color(grey-concrete);
      }
    }
  }

  &__location {
    display: block;
    border-top: 1px solid color('grey-whisper');
    padding: 16px 13px;

    @include small-desktop {
      display: none;
    }
  }

  &__content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 16px;

    @include tablet {
      padding: 16px 0;
    }

    @include desktop {
      padding: 20px 0;
    }
  }

  &__left {
    @include small-desktop {
      gap: 0;
    }
    display: flex;
    align-items: center;
    gap: 16px;
  }

  &__logo {
    width: 97px !important;
    height: 24px !important;
    object-fit: contain;
    @include small-desktop {
      width: 108px !important;
      height: 30px !important;
    }
    @include desktop {
      width: 148px !important;
      height: 40px !important;
    }
  }

  &__button-catalog {
    width: 125px;
    height: 44px;
    background-color: #eee;
  }

  &__search {
    @include small-desktop {
      display: flex;
    }
    display: none;
    flex-grow: 1;
  }

  &__catalog-button {
    display: none !important;
    height: 44px;
    gap: 8px;
    border-radius: 8px;

    @include small-desktop {
      display: inline-flex !important;
    }
  }

  &__catalog-burger-text {
    display: none;
    color: color(white-light);
    font-size: 16px;
    font-weight: 700;
    line-height: 20px;

    @include small-desktop {
      display: block;
    }
  }

  &__burger {
    display: flex;
    flex-direction: column;
    gap: 4px;
    position: relative;
    width: 18px;
    height: 14px;
    background-color: transparent;

    &::before {
      position: absolute;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: color(white-light);
      border-radius: 1px;
      transition:
        transform 0.2s,
        background-color 0.2s;
      content: '';
      top: 0;
    }

    &::after {
      position: absolute;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: color(white-light);
      border-radius: 1px;
      transition:
        transform 0.2s,
        background-color 0.2s;
      content: '';
      bottom: 0;
    }

    span {
      position: absolute;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: color(white-light);
      border-radius: 1px;
      transition:
        transform 0.2s,
        background-color 0.2s;
      top: 50%;
      transform: translateY(-50%);
    }
  }

  &__mobile-burger {
    display: flex;
    flex-direction: column;
    width: 18px;
    height: 14px;
    gap: 4px;
    position: relative;

    @include small-desktop {
      display: none;
    }

    &::before {
      position: absolute;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: color(mine-shaft);
      border-radius: 1px;
      transition:
        transform 0.2s,
        background-color 0.2s;
      content: '';
      top: 0;
    }

    &::after {
      position: absolute;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: color(mine-shaft);
      border-radius: 1px;
      transition:
        transform 0.2s,
        background-color 0.2s;
      content: '';
      bottom: 0;
    }

    span {
      position: absolute;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: color(mine-shaft);
      border-radius: 1px;
      transition:
        transform 0.2s,
        background-color 0.2s;
      top: 50%;
      transform: translateY(-50%);
    }
  }

  &__mobile-burger--catalog-opened {
    span {
      background-color: transparent;
    }

    &::before {
      background-color: color(grey-nobel);
      transform: translateY(6px) rotate(45deg);
    }

    &::after {
      background-color: color(grey-nobel);
      transform: translateY(-6px) rotate(-45deg);
    }
  }

  &__burger--catalog-opened {
    span {
      background-color: transparent;
    }

    &::before {
      transform: translateY(6px) rotate(45deg);
    }

    &::after {
      transform: translateY(-6px) rotate(-45deg);
    }
  }
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateX(20px);
  opacity: 0;
}
</style>
