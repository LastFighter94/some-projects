<template>
  <div :class="b()">
    <div :class="b('search-favorite')">
      <UiIcon
        :name="IconName.SEARCH_CATALOG_MOBILE"
        width="24"
        height="24"
        :class="b('search-icon')"
        @click="emit('toggleSearch')"
      />

      <div :class="b('favorite-cnt')">
        <UiIcon
          :name="IconName.STAR_CATALOG_MOBILE"
          width="24"
          height="24"
          :class="b('favorite-icon')"
          @click="onClickFavorites"
        />
        <client-only>
          <p :class="b('counter')">
            {{ favoriteStore.favoriteCount }}
          </p>
        </client-only>
      </div>
    </div>

    <ModalDropdown
      ref="dropdownRef"
      width="262px"
      :class="b('account-menu-modal')"
    >
      <div :class="b('profile')" @click="profileClick">
        <UiIcon
          :class="b('profile-icon')"
          width="24"
          height="24"
          :name="IconName.PROFILE"
        />
        <p :class="b('profile-text')">
          {{ isAuthorized ? $t('header.profile') : $t('header.login') }}
        </p>
      </div>

      <template #popper>
        <ul :class="b('account-menu')">
          <li
            v-for="menuItem in accountMenuItems()[THEME.GZ]"
            :key="menuItem.label"
            :class="b('account-menu-item')"
            @click="accountMenuItemClicked(menuItem)"
          >
            <UiIcon
              v-if="menuItem.icon"
              :name="menuItem.icon"
              width="20"
              height="20"
              :class="b('account-menu-icon')"
            />
            {{ menuItem.label }}
          </li>
        </ul>
      </template>
    </ModalDropdown>

    <div :class="b('favorites')" @click="onClickFavorites">
      <UiIcon
        :class="b('favorites-icon')"
        width="24"
        height="24"
        :name="IconName.STAR_CATALOG_MOBILE"
      />
      <p :class="b('favorites-text')">{{ $t('header.favorite') }}</p>
      <client-only>
        <p :class="b('counter')" style="right: 10px">
          {{ favoriteStore.favoriteCount }}
        </p>
      </client-only>
    </div>
    <NuxtLink :to="routerPath.checkout()" :class="b('basket')">
      <UiIcon
        :class="b('basket-icon')"
        width="24"
        height="24"
        :name="IconName.BASKET_V2"
      />
      <p :class="b('basket-text')">{{ $t('header.cart') }}</p>
      <p :class="b('counter')">
        <client-only>
          {{ cartStore.totalQuantity }}
        </client-only>
      </p>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { navigateTo } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { routerPath } from '@/router';
import { useFavoriteStore } from '@/entities/favorite/store';
import { useUserStore } from '@/entities/user';
import { useCartStore } from '@/entities/cart';
import { ModalDropdown } from '@/shared/ui/modal/dropdown';
import {
  accountMenuItems,
  AccountMenuActions,
  IMenuItem,
} from '@/features/header/user-action/model';
import { THEME } from '@/shared/lib/theme';

const favoriteStore = useFavoriteStore();
const userStore = useUserStore();
const cartStore = useCartStore();

const dropdownRef = ref<InstanceType<typeof ModalDropdown> | null>(null);

const isAuthorized = computed(() => {
  return useUserStore().isAuthorized;
});

function onClickFavorites() {
  navigateTo(routerPath.favorites());
}

function logout() {
  userStore.clearUser();
  cartStore.fetchCart();
  navigateTo(routerPath.index());
}

function accountMenuItemClicked(menuItem: IMenuItem) {
  if (menuItem.link) navigateTo(menuItem.link);
  if (menuItem.action === AccountMenuActions.LOGOUT) logout();
  dropdownRef.value?.close();
}

function profileClick() {
  if (isAuthorized.value) {
    dropdownRef.value?.open();
  } else {
    setTimeout(() => dropdownRef.value?.close());
    emit('openSignInModal');
  }
}

const emit = defineEmits(['toggleSearch', 'openSignInModal']);

const { b } = useStyle('header-user-action-gz');
</script>

<style scoped lang="scss">
$block: 'header-user-action-gz';

.#{$block} {
  display: flex;
  align-items: center;
  gap: 14px;

  @include small-desktop {
    margin-left: 4px;
    gap: 12px;
  }

  &__search-favorite {
    display: flex;
    align-items: center;
    gap: 24px;
    @include small-desktop {
      display: none;
    }
  }

  &__search-icon {
    color: color(mine-shaft);
  }

  &__favorite-icon {
    color: color(mine-shaft);
  }

  &__profile {
    display: none;
    flex-direction: column;
    align-items: center;
    color: color(mine-shaft);
    min-width: 68px;

    @include hover {
      color: color(primary);
    }

    @include small-desktop {
      display: flex;
    }
  }

  &__profile-text {
    color: currentColor;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    margin-top: 4px;
    letter-spacing: 0.2px;
  }

  &__account-menu {
    list-style-type: none;
    padding: 8px;
  }

  &__account-menu-item {
    @include fontMedRegular;
    line-height: 24px;
    width: 100%;
    height: 46px;
    display: flex;
    gap: 10px;
    align-items: center;
    color: color(mine-shaft);
    padding: 0 10px;
    border-radius: 6px;

    &:last-child {
      color: color(grey-nobel);
    }

    @include hover {
      background: color(primary-light);
    }
  }

  &__favorites {
    display: none;
    flex-direction: column;
    align-items: center;
    position: relative;
    cursor: pointer;
    color: color(mine-shaft);
    min-width: 68px;

    @include small-desktop {
      display: flex;
    }

    @include hover {
      color: color(primary);
    }
  }

  &__favorite-cnt {
    position: relative;
  }

  &__favorites-text {
    color: currentColor;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    margin-top: 4px;
    letter-spacing: 0.2px;
  }

  &__basket {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    position: relative;
    cursor: pointer;
    color: color(mine-shaft);
    text-decoration: none;

    @include small-desktop {
      gap: 0;
      min-width: 68px;
    }

    @include hover {
      color: color(primary);
    }
  }

  &__mobile-basket-icon {
    @include small-desktop {
      display: none;
    }
  }

  &__basket-text {
    display: none;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    margin-top: 4px;
    letter-spacing: 0.2px;
    color: currentColor;

    @include small-desktop {
      display: block;
    }
  }

  &__counter {
    padding: 0 4px;
    border-radius: 10px;
    background: color(lava);
    position: absolute;
    color: color(white-light);
    font-size: 12px;
    font-weight: 600;
    line-height: 16px;
    right: -10px;
    top: -6px;

    @include small-desktop {
      padding: 2px 4px;
      min-width: 20px;
      text-align: center;
      border-radius: 10px;
      background: color(lava);
      position: absolute;
      color: color(white-light);
      font-size: 12px;
      font-weight: 600;
      line-height: 16px;
      right: 5px;
      top: -8px;
    }
  }
}
</style>
