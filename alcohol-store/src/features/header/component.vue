<template>
  <header :class="b()">
    <HeaderLine :class="b('line', { 'is-hidden': isFixed })" />

    <UiContainer>
      <div
        ref="headerRef"
        :class="
          b('header-grey-wrapper', {
            isFixed: isCatalogOpened,
          })
        "
      >
        <div
          :class="
            b('main-header', {
              isDynamicFixedStyle: isFixed,
              isFixed: isCatalogOpened,
            })
          "
        >
          <NuxtLink :class="b('logo')" :to="{ name: routerName.INDEX }">
            <img :src="logo" alt="logo image" :class="b('logo-image')" />
          </NuxtLink>

          <UiButton
            :class="b('button')"
            :icon="catalogIcon"
            :size="BtnSizes.Slim"
            name="Каталог"
            @click="onToggleCatalog"
          />
          <HeaderSearch
            v-model="searchValue"
            :class="b('search-input')"
            @search="onSearch()"
          />
          <HeaderUserActionIcon />

          <component
            :is="isBurgerOpened ? SvgIcons.exit : SvgIcons.burger"
            :class="b('mobile-burger')"
            @click="handleBurgerOpen"
          />
        </div>
      </div>

      <HeaderProductLine />

      <UiSearch
        v-model="searchValue"
        :class="b('mobile-search')"
        :attributes="{ required: true }"
        placeholder="Например, красное сухое вино"
        @submit="onSearch()"
      />
      <HeaderSubSearch />
    </UiContainer>
  </header>

  <HeaderCatalogMobile v-if="isBurgerOpened" />
  <Transition name="slide-fade">
    <HeaderCatalogDesktop
      v-if="isCatalogOpened"
      :style="{ '--header-height': `${headerHeight}px` }"
      @close="onToggleCatalog"
    >
      <HeaderCatalogNavbar @on-mouse-enter="onMouseEnter" />
      <HeaderCatalogContent :hovered-item-data="hoveredItemData" />
    </HeaderCatalogDesktop>
  </Transition>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue';

import logo from '@/assets/images/logo.png';
import { useStyle } from '~/shared/lib/style';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { HeaderSearch } from '~/features/header/search';
import { HeaderUserActionIcon } from '~/features/header/user-action-icon';
import { HeaderLine } from '~/features/header/line';

import { HeaderSubSearch } from '~/features/header/sub-search';
import { UiSearch } from '~/shared/ui/ui-input/search';
import { UiContainer } from '~/shared/ui/blocks/container';
import { SvgIcons } from '~/shared/ui/svg/model';
import { HeaderCatalogMobile } from '~/features/header/catalog-mobile';
import {
  HeaderCatalogDesktop,
  type CatalogMenuItemByHands,
  catalogDesktopData,
} from '~/features/header/catalog-desktop';
import { HeaderCatalogNavbar } from '~/features/header/catalog-navbar';
import { HeaderCatalogContent } from '~/features/header/catalog-content';
import { HeaderProductLine } from '~/features/header/product-line';
import { lockBodyScroll, unlockBodyScroll } from '~/shared/lib/lock-scroll';
import { getQueryValue, routerName } from '~/router';
import { AllowedCatalogWidgetQueryKey } from '~/entities/catalog/model';

const { b } = useStyle('header');
const router = useRouter();
const route = useRoute();

const headerRef = ref<HTMLElement | null>(null);
const headerHeight = ref(0);

const isFixed = ref(false);
const isCatalogOpened = ref(false);
const isBurgerOpened = ref(false);

const hoveredItemData = ref<CatalogMenuItemByHands>(catalogDesktopData[0]);

const defaultSearchQuery = route.query[AllowedCatalogWidgetQueryKey.text];
const searchValue = ref(
  defaultSearchQuery ? getQueryValue('string', defaultSearchQuery) : '',
);

function updateHeaderHeight() {
  if (headerRef.value) {
    headerHeight.value = headerRef.value.offsetHeight;
  }
}

function handleScroll() {
  isFixed.value = window.scrollY > 32;
}

onMounted(() => {
  updateHeaderHeight();
  window.addEventListener('resize', updateHeaderHeight);
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateHeaderHeight);
  window.removeEventListener('scroll', handleScroll);
});

function onMouseEnter(data: CatalogMenuItemByHands) {
  hoveredItemData.value = data;
}

function handleBurgerOpen() {
  isBurgerOpened.value = !isBurgerOpened.value;
  if (isBurgerOpened.value) {
    lockBodyScroll();
  } else {
    unlockBodyScroll();
  }
}

function onToggleCatalog() {
  isCatalogOpened.value = !isCatalogOpened.value;
  if (isCatalogOpened.value) {
    lockBodyScroll();
  } else {
    unlockBodyScroll();
  }
}

function onSearch() {
  router.push({
    name: routerName.SEARCH_RESULT,
    query: { [AllowedCatalogWidgetQueryKey.text]: searchValue.value },
  });
}

watch(
  () => route.path,
  () => {
    const searchQuery = route.query[AllowedCatalogWidgetQueryKey.text];
    if (route.name !== routerName.SEARCH_RESULT) {
      searchValue.value = '';
    } else if (!searchValue.value && searchQuery) {
      searchValue.value = getQueryValue('string', searchQuery);
    }
  },
);

const catalogIcon = computed(() => (isCatalogOpened.value ? 'exit' : 'burger'));
</script>

<style scoped lang="scss">
$block: 'header';

.#{$block} {
  &__header-grey-wrapper {
    width: 100vw;
    background-color: transparent;
    transition: background-color 0.2s;
    z-index: 95;

    &--isFixed {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background-color: color('text-sc-two');
      display: flex;
      justify-content: center;
    }
  }

  &__main-header {
    position: relative;
    top: 0;
    left: 0;
    z-index: 90;
    width: 100%;
    padding: 15px 16px 0 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: 0 0 24px 24px;
    box-shadow: 0 11px 18.3px 0 rgba(16, 0, 36, 0.05);
    background-color: color(white);

    &--isFixed {
      border-radius: 0;
    }

    @include small-desktop {
      max-width: 1000px;
    }

    @include desktop {
      max-width: 1150px;
    }

    @include over-desktop {
      max-width: 1360px;
    }

    &--isDynamicFixedStyle {
      position: fixed;
      top: 0;
      right: 50%;
      left: 50%;
      transform: translateX(-50%);
      width: 100%;

      @include small-desktop {
        max-width: 1000px;
      }

      @include desktop {
        max-width: 1150px;
      }

      @include over-desktop {
        max-width: 1360px;
      }
    }
  }

  &__logo {
    text-decoration: none;
    max-width: 110px;
    cursor: pointer;
    margin-right: 72px;
    width: 100%;
    height: 100%;

    @include small-desktop {
      max-width: 146px;
      width: 100%;
    }
  }

  &__button {
    display: none;
    font-weight: 600;
    margin-right: 16px;

    @include small-desktop {
      display: flex;
    }
  }

  &__search-input {
    margin-right: 111px;
  }

  &__mobile-burger {
    max-width: 24px;
    max-height: 24px;
    width: 100%;
    color: color(amethyst-purple);

    @include small-desktop {
      display: none;
    }
  }

  &__mobile-search {
    padding: 6px 0;

    @include small-desktop {
      display: none;
    }
  }
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-50px);
  opacity: 0;
}
</style>
