<template>
  <div :class="b()">
    <UiContainer :class="b('inner-container')">
      <div :class="b('left')">
        <div :class="b('contacts')">
          <UiIcon :name="IconName.CALL" width="20" height="20" />
          <div :class="b('phone')">
            <p :class="b('phone-number')">
              <a
                :href="`tel:${getPhone().replace(/\s+/g, '')}`"
                :class="b('phone-link')"
              >
                {{ getPhone() }}
              </a>
              <span :class="b('phone-text')">(круглосуточно)</span>
            </p>
          </div>
          <div :class="b('navigation')">
            <template v-for="nav in headerLineLinksGz366()" :key="nav.name">
              <NuxtLink
                v-if="nav.href"
                :key="nav.name"
                :to="nav.href"
                :class="b('navigation-item')"
              >
                {{ nav.name }}
              </NuxtLink>

              <span
                v-else
                :class="b('navigation-item')"
                @click="certificatesSidebarShown = true"
              >
                {{ nav.name }}
              </span>
            </template>
          </div>
        </div>
      </div>
      <div :class="b('right')">
        <div :class="b('location')">
          <HeaderLocation @open-region-modal="emit('openRegionModal')" />
        </div>
        <div
          v-if="!userStore.isAuthorized"
          :class="b('login')"
          @click="emit('openSignInModal')"
        >
          <p :class="b('login-text')">Войти</p>
        </div>

        <ModalDropdown
          v-else
          ref="dropdownRef"
          width="200px"
          :class="b('account-menu-modal')"
          is-show-arrow
        >
          <div :class="b('account-menu-trigger')">
            <UiIcon
              :name="IconName.PERSON_CIRCLED"
              width="18"
              height="18"
              :class="b('person-icon')"
            />

            <p :class="b('profile-link')">
              {{ userData }}
            </p>
          </div>

          <template #popper>
            <ul :class="b('account-menu')">
              <li
                v-for="menuItem in accountMenuItems()[THEME.THIRTY_SIX_SIX]"
                :key="menuItem.label"
                :class="b('account-menu-item')"
                @click="accountMenuItemClicked(menuItem)"
              >
                {{ menuItem.label }}
              </li>
            </ul>
          </template>
        </ModalDropdown>

        <div :class="b('favorites')" @click="onClickFavorites">
          <UiIcon
            :class="b('favorites-star')"
            :name="IconName.STAR_V2"
            width="24"
            height="24"
          />
          <p :class="b('favorites-text')">Избранное</p>
        </div>
      </div>

      <CertificatesSidebar v-model:show="certificatesSidebarShown" />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { navigateTo } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { UiContainer } from '@/shared/ui/blocks/container';
import { routerPath } from '@/router';
import { useUserStore } from '@/entities/user';
import getPhone from '@/entities/common/phones/composables/get-phone';
import { headerLineLinksGz366 } from '@/features/header/line/model';
import { ModalDropdown } from '@/shared/ui/modal/dropdown';
import {
  AccountMenuActions,
  accountMenuItems,
  IMenuItem,
} from '@/features/header/user-action/model';
import { THEME } from '@/shared/lib/theme';
import { useCartStore } from '@/entities/cart';
import { CertificatesSidebar } from '@/features/header/certificates-sidebar';
import { HeaderLocation } from '@/features/header/location';

const userStore = useUserStore();
const cartStore = useCartStore();

const certificatesSidebarShown = ref(false);
const dropdownRef = ref<InstanceType<typeof ModalDropdown> | null>(null);

const userData = computed(
  () =>
    userStore.data?.firstName ||
    userStore.data?.phone ||
    userStore.data?.email ||
    userStore.data?.id,
);

function onClickFavorites() {
  navigateTo(routerPath.favorites());
}

function logout() {
  userStore.clearUser();
  cartStore.fetchCart();
  navigateTo(routerPath.index());
}

function accountMenuItemClicked(menuItem: IMenuItem) {
  dropdownRef.value?.close();
  if (menuItem.link) navigateTo(menuItem.link);
  if (menuItem.action === AccountMenuActions.LOGOUT) logout();
}

const { b } = useStyle('header-line-366');
const emit = defineEmits(['openRegionModal', 'openSignInModal']);
</script>

<style scoped lang="scss">
$block: 'header-line-366';

.#{$block} {
  display: none;
  padding: 8px 0;
  border-bottom: 1px solid color(grey-whisper);

  @include small-desktop {
    display: block;
  }

  &__inner-container {
    display: flex;
    justify-content: space-between;
  }

  &__contacts {
    display: flex;
    align-items: flex-start;
    gap: 4px;
    white-space: nowrap;

    @include desktop {
      align-items: center;
    }
  }

  &__phone-number {
    display: flex;
    gap: 8px;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 20px;
  }

  &__phone-text {
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
    color: color(grey-nobel);
  }

  &__navigation {
    margin-left: 12px;
    display: flex;
    gap: 12px;
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    flex-wrap: nowrap;
    justify-content: flex-end;
    align-items: center;
  }

  &__navigation-item {
    text-decoration: none;
    color: color(black-dark);
    white-space: nowrap;

    &:first-child {
      background: #fdcce2;
      border-radius: 50px;
      padding: 2px 6px;
    }

    @include hover {
      color: color('secondary');
    }
  }

  &__right {
    width: auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-items: center;
    gap: 16px;
    flex-shrink: 1;
  }

  &__pharmacies {
    @include fontCapture;
    text-decoration: none;
    color: color(mine-shaft);

    @include hover {
      color: color('secondary');
    }
  }

  &__login-text {
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;

    @include hover {
      color: color('secondary');
    }
  }

  &__location {
    display: none;
    margin-left: 8px;
    flex-shrink: 1;

    @include small-desktop {
      display: block;
    }
  }

  &__favorites {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    flex-basis: auto;

    @include hover {
      color: color('secondary');
    }
  }

  &__favorites-star {
    color: color(raiden-blue);
  }

  &__phone-link {
    color: inherit;
    text-decoration: none;

    @include hover {
      color: color('secondary');
    }
  }

  &__profile-link {
    @include fontBoldCapture;
    line-height: 16px;
    text-decoration: none;
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }

  &__account-menu {
    list-style-type: none;
    padding: 20px 30px;
  }

  &__account-menu-item {
    @include fontCapture;
    line-height: normal;
    width: 100%;
    height: 28px;
    color: color(mine-shaft);
    padding: 5px 0;

    @include hover {
      color: color(secondary);
    }
  }

  &__account-menu-trigger {
    display: flex;
    gap: 6px;
    align-items: center;
  }

  &__person-icon {
    color: color(grey-silver);
  }
}
</style>
