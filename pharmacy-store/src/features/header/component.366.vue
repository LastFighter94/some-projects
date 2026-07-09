<template>
  <header :class="b(true)">
    <HeaderLine
      @open-region-modal="isRegionAndGetMethodModalOpened = true"
      @open-sign-in-modal="isSignInModalOpened = true"
    />
    <UiContainer>
      <div :class="b('content')">
        <div :class="b('logo-container')">
          <div :class="b('mobile-catalog')" @click="onToggleMenu">
            <div
              :class="b('mobile-burger', { 'catalog-opened': isCatalogOpened })"
            >
              <span />
            </div>
          </div>
          <NuxtLink :to="routerPath.index()">
            <UiIcon :class="b('logo')" :name="IconName.LOGO_366" is-filled />
          </NuxtLink>
        </div>
        <div
          :class="b('catalog')"
          class="analytic-header-catalog"
          :data-opened-catalog="isCatalogOpened"
          @click="onToggleMenu"
        >
          <div
            class="analytic-header-catalog"
            :class="b('burger', { 'catalog-opened': isCatalogOpened })"
          >
            <span class="analytic-header-catalog" />
          </div>
        </div>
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
          @open-favorite-modal="isFavoriteModalOpened = true"
          @toggle-search="isVisibleMobileSearch = true"
        />
        <Transition name="slide-fade">
          <HeaderCatalog
            v-show="isCatalogOpened"
            @close="closeModal"
            @click.stop
          >
            <HeaderSidebar
              @on-mouseenter="onMouseenter"
              @open-region-modal="isRegionModalOpened = true"
              @close-catalog="closeModal"
              @open-sign-in-modal="isSignInModalOpened = true"
            />
            <template v-for="(data, index) in menuItems" :key="index">
              <HeaderCatalogContent
                v-show="hoveredItem && data.name === hoveredItem.name"
                :data="data"
                @close-catalog="closeModal"
              />
            </template>
          </HeaderCatalog>
        </Transition>
      </div>
      <div :class="b('favorite-pharmacy')">
        <HeaderLocation
          @open-region-modal="isRegionAndGetMethodModalOpened = true"
        />
      </div>
    </UiContainer>
  </header>

  <SelectRegionModal
    v-if="isRegionModalOpened"
    v-model:show="isRegionModalOpened"
  />

  <SelectRegionAndGetMethodModal
    v-if="isRegionAndGetMethodModalOpened"
    v-model:show="isRegionAndGetMethodModalOpened"
    @open-region-modal="isRegionModalOpened = true"
  />

  <SignInModal v-if="isSignInModalOpened" v-model:show="isSignInModalOpened" />
</template>

<script setup lang="ts">
import { RouteLocationRaw, Router } from 'vue-router';
import { useRouter, navigateTo, useRuntimeConfig } from 'nuxt/app';
import {
  ref,
  nextTick,
  defineAsyncComponent,
  onMounted,
  onBeforeUnmount,
} from 'vue';
import { useStyle } from '@/shared/lib/style';
import { HeaderSearch } from '@/features/header/search';
import { HeaderSearchMobile } from '@/features/header/search-mobile';
import { routerPath } from '@/router';
import { CatalogPageQueryKey } from '@/entities/catalog';
import { HeaderLine } from '@/features/header/line';
import { HeaderCatalog } from '@/features/header/catalog';
import { HeaderCatalogContent } from '@/features/header/content';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { HeaderUserAction } from '@/features/header/user-action';
import { HeaderSidebar } from '@/features/header/sidebar';
import { lockBodyScroll, unlockBodyScroll } from '@/shared/lib/lock-scroll';
import { MenuItem } from '@/features/header/catalog/model';
import { getMenuItems } from '@/features/header/catalog/menu-items';
import { THEME } from '@/shared/lib/theme';
import emitter from '@/utils/globalEventEmitter';
import { HeaderLocation } from '@/features/header/location';
import { useFavoriteStore } from '@/entities/favorite/store';

const SelectRegionModal = defineAsyncComponent(
  () => import('@/features/city/select-region-modal/component.vue'),
);

const SignInModal = defineAsyncComponent(
  () => import('@/features/user/authorization-modal/component.vue'),
);

const SelectRegionAndGetMethodModal = defineAsyncComponent(
  () => import('@/features/header/region-get-method-modal/component.vue'),
);

const router: Router = useRouter();
const currentQuery = router.currentRoute.value.query;
const searchKey = CatalogPageQueryKey.text;
let defaultValue = '';

const {
  public: { theme },
} = useRuntimeConfig();

const favoriteStore = useFavoriteStore();

const isCatalogOpened = ref(false);
const isRegionModalOpened = ref(false);
const isRegionAndGetMethodModalOpened = ref(false);
const isVisibleMobileSearch = ref(false);
const isSignInModalOpened = ref(false);
const isFavoriteModalOpened = ref(false);
const menuItems = getMenuItems(theme as THEME);
const hoveredItem = ref<MenuItem>(menuItems[0]);

onMounted(async () => {
  window.addEventListener('click', onWindowClicked);
  emitter.on('HeaderSearchModalOpen', headerSearchModalOpen);

  await favoriteStore.waitInitializeStore();
});

onBeforeUnmount(() => {
  window.removeEventListener('click', onWindowClicked);
});

const onMouseenter = (data: MenuItem) => {
  hoveredItem.value = data;
};

const closeModal = () => {
  unlockBodyScroll();

  nextTick(() => {
    isCatalogOpened.value = false;
    unlockBodyScroll();
  });
};

const onToggleMenu = (e: MouseEvent) => {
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

function onWindowClicked() {
  if (isCatalogOpened.value) {
    isCatalogOpened.value = false;
    unlockBodyScroll();
  }
}

const { b } = useStyle('header-366');
</script>

<style scoped lang="scss">
$block: 'header-366';

.#{$block} {
  @include fontH4;
  position: sticky;
  top: 0;
  background-color: white;
  z-index: 30;

  @include tablet {
    box-shadow: 0 2px 18px 0 rgba(0, 0, 0, 0.09);
  }

  @include small-desktop {
    display: block;
    box-shadow: none;
    border-bottom: 1px solid color(grey-whisper);
  }

  &__line {
    display: flex;
    align-items: center;
    justify-content: center;
    border-bottom: 1px solid color(grey-whisper);
  }

  &__favorite-pharmacy {
    display: block;
    border-top: 1px solid color('grey-whisper');
    padding: 16px 13px;

    @include small-desktop {
      display: none;
    }
  }

  &__content {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 16px;
    justify-content: space-between;

    @include tablet {
      padding: 16px 0;
    }

    @include small-desktop {
      padding: 23px 0;
      align-items: flex-start;
    }
  }

  &__logo-container {
    display: flex;
    align-items: center;
    gap: 12px;

    @include small-desktop {
      gap: 0;
    }
  }

  &__logo {
    width: 92px !important;
    height: 32px !important;

    @include small-desktop {
      width: 136px !important;
      height: 48px !important;
    }
  }

  &__catalog {
    display: none;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 48px;
    padding: 12px 20px;
    border: 2px solid color(grey-whisper);
    border-radius: 30px;
    transition: 0.3s;
    position: relative;
    cursor: pointer;
    @include small-desktop {
      display: flex;
    }

    @include hover {
      background-color: color(raiden-blue);
      color: color(white-light);
      .#{$block}__burger {
        &::before,
        &::after,
        span {
          background-color: color(white-light);
        }
      }

      .#{$block}__catalog-text {
        color: color(white-light);
      }

      .#{$block}__burger--catalog-opened {
        span {
          background-color: transparent;
        }
      }
    }
  }

  &__catalog-text {
    color: color(mine-shaft);
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
  }

  &__burger {
    display: flex;
    flex-direction: column;
    width: 18px;
    height: 14px;
    gap: 4px;
    position: relative;

    &::before {
      position: absolute;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: color(primary);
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
      background-color: color(primary);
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
      background-color: color(primary);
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
      background-color: color(grey-nobel);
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
      background-color: color(grey-nobel);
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
      background-color: color(grey-nobel);
      border-radius: 1px;
      transition:
        transform 0.2s,
        background-color 0.2s;
      top: 50%;
      transform: translateY(-50%);
    }
  }
  &__search {
    display: none;
    @include small-desktop {
      display: block;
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
  &__mobile-burger--catalog-opened {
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

  &__search {
    flex-grow: 1;
  }

  &__favorite {
    display: flex;
    align-items: center;
    padding: 8px 10px;
    min-height: 37px;
    border-top: 1px solid color(grey-concrete);

    @include tablet {
      display: none;
    }
  }

  &__text {
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    margin-left: 8px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    &--green {
      color: color(green-txt);
    }
  }

  &__icon-heart {
    color: color(green-txt);
  }

  &__icon-right {
    color: color(green-txt);
  }
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateX(20px);
  opacity: 0;
}
</style>
