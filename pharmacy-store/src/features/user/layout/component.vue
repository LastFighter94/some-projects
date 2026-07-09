<template>
  <template v-if="isLoading || (needForAuth && !isAuthorized)">
    <div :class="b('loader')">
      <UiSpinLoader :size="80" />
    </div>
  </template>
  <template v-else>
    <UiBreadcrumbs :list="breadcrumbs || defaultBreadcrumbs" />
    <UiContainer>
      <div :class="b(true)">
        <div :class="b('left-block')">
          <div :class="b('menu')">
            <template
              v-for="item in menuItems"
              :key="`${item.label}-${isAuthorized}`"
            >
              <NuxtLink
                v-if="item.link"
                :class="b('link')"
                :active-class="b('current-link')"
                :to="item.link"
              >
                {{ item.label }}
              </NuxtLink>

              <p
                v-else-if="item.action === Actions.LOGOUT"
                :class="b('link')"
                @click="logout"
              >
                {{ item.label }}
              </p>

              <p
                v-else-if="item.action === Actions.LOGIN"
                :class="b('link')"
                @click="signInModal = true"
              >
                {{ item.label }}
              </p>
            </template>
          </div>
        </div>
        <div
          :class="b('center-block')"
          :style="{
            maxWidth: centerBlockMaxWidth,
            border:
              isGzTheme && isBorderedGz
                ? '1px solid color(\'grey-concrete\')'
                : 'none',
          }"
        >
          <div :class="b('mobile-menu-container')">
            <UiAccordion
              :is-default-open="false"
              :class="b('mobile-menu-accordion')"
            >
              <template #header>
                <h4 :class="b('mobile-menu-title')">
                  {{
                    pageTitle === menuItems[0].label
                      ? menuItems[0].altLabel
                      : pageTitle
                  }}
                </h4>
              </template>

              <ul :class="b('mobile-menu')">
                <li
                  v-for="menuItem in menuItems"
                  :key="menuItem.label"
                  :class="b('mobile-menu-item')"
                >
                  <NuxtLink
                    v-if="menuItem.link"
                    :class="b('mobile-menu-link')"
                    :active-class="isGzTheme ? b('current-link') : ''"
                    :to="menuItem.link"
                  >
                    {{ menuItem.altLabel ? menuItem.altLabel : menuItem.label }}
                  </NuxtLink>

                  <p
                    v-else-if="menuItem.action === Actions.LOGOUT"
                    :class="b('mobile-menu-link')"
                    @click="logout"
                  >
                    {{ menuItem.label }}
                  </p>
                </li>
              </ul>
            </UiAccordion>
          </div>

          <slot />
        </div>
        <div v-if="$slots.rightBlock" :class="b('right-block')">
          <slot name="rightBlock" />
        </div>
      </div>
    </UiContainer>
  </template>

  <UserSignIn
    v-if="signInModal"
    :show="signInModal"
    @update:show="closeSignInModal"
  />
</template>

<script setup lang="ts">
import { computed, PropType, onMounted, ref } from 'vue';
import { navigateTo, useRouter, useRuntimeConfig } from 'nuxt/app';
import { useI18n } from 'vue-i18n';
import { UiContainer } from '@/shared/ui/blocks/container';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import { useUserStore } from '@/entities/user';
import { useLocalStorage } from '@/shared/lib/browser';
import {
  authorizedMenuItems,
  unauthorizedMenuItems,
  authPages,
  Actions,
} from '@/features/user/layout/model';
import { THEME } from '@/shared/lib/theme';
import { useCityStore } from '@/entities/city';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { UserSignIn } from '@/features/user/authorization-modal';
import { useCartStore } from '@/entities/cart';
import { UiAccordion } from '@/shared/ui/accordion';
import { sendToOldSiteVersion } from '@/utils/sendOldSiteVersion';
import { KEY_OF_AUTH_MODAL } from '@/shared/config';

const props = defineProps({
  pageTitle: {
    type: String,
    default: () => '',
  },
  centerBlockMaxWidth: {
    type: String,
    default: () => '715px',
  },
  isBorderedGz: {
    type: Boolean,
    default: () => true,
  },
  breadcrumbs: {
    type: Array as PropType<Breadcrumb[]>,
    default: () => null,
  },
});

const { t } = useI18n();
const {
  public: { theme, isGzTheme },
} = useRuntimeConfig();
const cityStore = useCityStore();
const userStore = useUserStore();
const cartStore = useCartStore();
const authModalStorage = useLocalStorage(KEY_OF_AUTH_MODAL, false);

const signInModal = ref(false);
const isLoading = ref(true);

const needForAuth = computed(() => {
  const currentRouteName = useRouter().currentRoute.value.name;

  return authPages.includes(currentRouteName) && !userStore.isAuthorized;
});

onMounted(async () => {
  isLoading.value = true;
  await userStore.waitInitializeUserData();
  isLoading.value = false;

  if (needForAuth.value) {
    authModalStorage.set(true);
    navigateTo(routerPath.index());
  }
});

function closeSignInModal() {
  signInModal.value = false;
  navigateTo(routerPath.index());
}

const isAuthorized = computed(() => {
  return useUserStore().isAuthorized;
});

const menuItems = computed(() => {
  return isAuthorized.value
    ? authorizedMenuItems()[theme as THEME]
    : unauthorizedMenuItems()[theme as THEME];
});

const unAuthedBreadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: props.pageTitle || '' },
];

const authedBreadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: t('menu.lk'), link: routerPath.myProfile() },
  { name: props.pageTitle || '' },
];

const defaultBreadcrumbs = computed(() => {
  return isAuthorized.value ? authedBreadcrumbs : unAuthedBreadcrumbs;
});

function logout() {
  userStore.clearUser();
  cartStore.fetchCart();
  navigateTo(routerPath.index());
}

function goToOldSiteVersion() {
  sendToOldSiteVersion();
}

const { b } = useStyle('user-menu');
</script>

<style lang="scss" scoped>
$block: user-menu;

.#{$block} {
  display: flex;
  flex-wrap: wrap;

  @include tablet {
    padding-top: 20px;
    flex-wrap: nowrap;
  }

  &__left-block {
    display: none;
    padding: 0 7.5px;

    @include tablet {
      display: block;
      width: 25%;
    }
  }

  &__center-block {
    position: relative;
    width: 100%;
    padding: 80px 25px 0 0;
    order: 2;

    @include tablet {
      padding: 0;
      width: 75%;
      order: 1;
    }
  }

  &__right-block {
    width: 100%;
    padding: 45px;
    max-width: 715px;
    order: 1;

    @include tablet {
      margin-left: 32px;
      width: 280px;
      min-width: 280px;
      order: 2;
      padding: 0;
    }
  }

  &__loader {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 50px 0;
  }

  &__mobile-menu-container {
    position: absolute;
    width: calc(100% - 50px);
    top: 15px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 2;
    display: block;

    @include tablet {
      display: none;
    }
  }

  &__mobile-menu-title {
    @include fontRegular;
    line-height: 19px;
  }

  &__mobile-menu {
    position: relative;
    top: -5px;
    width: 100%;
    border: 2px solid color(primary);
    border-top: none;
    padding: 0 30px 10px 30px;
    border-radius: 0 0 25px 25px;
    list-style-type: none;
    z-index: 99;
  }

  :deep(.ui-accordion__header) {
    border: 2px solid color(primary);
    border-radius: 25px;
    padding: 0 30px;
    height: 50px;
    display: flex;
    align-items: center;
  }

  :deep(.ui-accordion__header.ui-accordion__header--status--opened) {
    border-bottom: none;
    border-radius: 25px 25px 0 0;
  }

  :deep(.ui-accordion__body) {
    padding: 0;
    transition: none;
    background: color(white-light);
    border-radius: 0 0 25px 25px;
  }

  &__old-site-msg {
    width: 100%;
    background: color(sky-blue);
    height: fit-content;
    padding: 0 8px;
    border-radius: 0 0 12px 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
  }

  &__old-site-btn {
    max-width: 110px;
  }
}

:deep(.ui-accordion) {
  width: 100%;
  max-width: none;
}

.#{$block}--theme--gz {
  .#{$block} {
    &__center-block {
      border: 1px solid color('grey-concrete');
    }

    &__menu {
      border: 1px solid color('grey-concrete');
      display: flex;
      flex-direction: column;
    }

    &__link,
    &__mobile-menu-link {
      @include fontBoldCapture;
      line-height: 22px;
      color: color(black-dark);
      padding: 20px 24px 20px 48px;
      text-decoration: none;
      font-weight: 700;

      &:not(:last-child) {
        border-bottom: 1px solid color('grey-concrete');
      }

      &:hover {
        color: #e84c04;
      }

      @include small-desktop {
        @include fontBoldRegular;
        line-height: 22px;
      }
    }

    &__mobile-menu-item {
      width: 100%;
      height: fit-content;
      border-bottom: 1px solid color(grey-concrete);
    }

    &__mobile-menu-link {
      @include fontBoldRegular;
      line-height: 22px;
      display: block;
      width: 100%;
      padding: 15px 10px 15px 36px;
    }

    &__mobile-menu {
      padding-top: 4px;
    }

    &__current-link {
      background-color: color('primary');
      color: color('white-light');
      pointer-events: none;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__center-block {
      padding: 80px 16px 0 16px;
      @include tablet {
        padding: 80px 25px 0 0;
      }
    }

    &__menu {
      display: flex;
      flex-direction: column;
      padding-top: 20px;
    }

    &__link,
    &__mobile-menu-link {
      @include fontBoldRegular;
      line-height: 22px;
      text-decoration: none;
      cursor: pointer;
      margin-bottom: 12px;
      color: color(black-dark);

      &:hover {
        color: color('secondary');
      }

      @include small-desktop {
        @include fontBoldRegular;
        line-height: 22px;
      }
    }

    &__mobile-menu-item {
      padding: 5px 0;
    }

    &__mobile-menu-link {
      @include fontBoldRegular;
      line-height: 22px;
      margin-bottom: 0;
    }

    &__current-link {
      color: color('green-txt');
      pointer-events: none;
    }
  }
}
</style>
