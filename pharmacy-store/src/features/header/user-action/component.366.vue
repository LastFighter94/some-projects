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

    <NuxtLink :to="routerPath.checkout()" :class="b('basket')">
      <UiIcon
        :class="b('basket-icon')"
        width="24"
        height="24"
        :name="IconName.BASKET_V2"
      />
      <div :class="b('counter')">
        <client-only>
          {{ cartStore.totalQuantity }}
        </client-only>
      </div>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { navigateTo } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { routerPath } from '@/router';
import { useFavoriteStore } from '@/entities/favorite/store';
import { useCartStore } from '@/entities/cart';

const favoriteStore = useFavoriteStore();
const cartStore = useCartStore();

function onClickFavorites() {
  navigateTo(routerPath.favorites());
}

const { b } = useStyle('header-user-action-366');
const emit = defineEmits(['toggleSearch', 'openFavoriteModal']);
</script>

<style scoped lang="scss">
$block: 'header-user-action-366';

.#{$block} {
  display: flex;
  align-items: center;
  gap: 24px;

  &__search-favorite {
    display: flex;
    align-items: center;
    gap: 24px;

    @include tablet {
      display: none;
    }
  }

  &__search-icon {
    color: color(mine-shaft);
  }

  &__favorite-icon {
    color: color(mine-shaft);
  }

  &__favorite-cnt {
    position: relative;
  }

  &__favorite-pharmacy {
    display: none;
    padding: 6px 12px;
    gap: 6px;
    border-radius: 60px;
    border: 2px solid color(grey-whisper);
    transition: 0.3s;
    cursor: pointer;
    height: 48px;
    width: 240px;

    @include hover {
      background-color: #eee;
    }

    @include tablet {
      display: flex;
      align-items: center;
    }
  }

  &__favorite-pharmacy-icon {
    width: 24px;
    color: color(green-txt);
  }

  &__favorite-pharmacy-text {
    @include fontCapture;
    color: color(mine-shaft);
    white-space: nowrap;
    display: flex;
    flex-direction: column;
    width: 240px;
  }

  &__chosen-pharmacy {
    @include fontSmall;
  }

  &__favorite-pharmacy-address {
    text-overflow: ellipsis;
    overflow: hidden;
    width: 180px;
  }

  &__basket {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    position: relative;
    cursor: pointer;
    text-decoration: none;

    @include tablet {
      display: grid;
      grid-template-columns: 1fr auto;
      padding: 12px 24px;
      max-width: 122px;
      width: 100%;
      border-radius: 40px;
      background: color(secondary);
      cursor: pointer;
      align-items: center;
      gap: 12px;
    }
  }

  &__basket-icon {
    color: color(mine-shaft);

    @include tablet {
      color: color(white-light);
    }
  }

  &__counter {
    padding: 0 4px;
    border-radius: 10px;
    background: color(secondary);
    position: absolute;
    color: color(white-light);
    font-size: 12px;
    font-weight: 600;
    line-height: 16px;
    right: -8px;
    top: -5px;
    min-width: 16px;
    text-align: center;

    @include tablet {
      position: static;
      min-width: 24px;
      height: 24px;
      border-radius: 30px;
      background: color(white-light);
      color: color(mine-shaft);
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;
      padding: 0 7px;
    }
  }
}
</style>
