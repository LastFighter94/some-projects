<template>
  <div :class="b()">
    <NuxtLink
      v-for="link in menuLinks"
      :key="link.name"
      :to="link.path"
      :class="b('link')"
    >
      {{ link.name }}
      <SvgIcon name="arrowRight" :class="b('arrow-right')" />
    </NuxtLink>
    <div :class="[b('link'), b('link-logout')]">
      <SvgIcon name="logout" :class="b('logout')" />
      Выйти
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useStyle } from '~/shared/lib/style';
import { routerName, currentPages } from '~/router/model.ts';
import { SvgIcon } from '~/shared/ui/svg';

const menuLinks = [
  {
    path: currentPages[routerName.PROFILE_PERSONAL_DATA],
    name: 'Личные данные',
  },
  {
    path: currentPages[routerName.MY_ORGANIZATIONS],
    name: 'Мои организации',
  },
  {
    path: currentPages[routerName.MY_ORDERS],
    name: 'Мои заказы',
  },
  {
    path: currentPages[routerName.MY_ADDRESSES],
    name: 'Мои адреса',
  },
  {
    path: currentPages[routerName.FAVORITES],
    name: 'Избранное',
  },
  {
    path: currentPages[routerName.CLUB_PROGRAM],
    name: 'Клубная программа',
  },
  {
    path: currentPages[routerName.MY_REVIEWS],
    name: 'Отзывы',
  },
  {
    path: currentPages[routerName.WAITING_LIST],
    name: 'Список ожидания',
  },
];

const { b } = useStyle('profile-menu');
</script>

<style scoped lang="scss">
$block: 'profile-menu';

.#{$block} {
  margin-top: 24px;

  @include small-desktop {
    margin-top: 16px;
  }

  &__link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 12px;
    text-decoration: none;
    color: color(amethyst-purple);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
    border-radius: 12px;
    transition: background-color 0.3s;

    @include small-desktop {
      padding: 12px 24px;
    }

    @include hover {
      background-color: color(ice-moon);
    }
  }

  &__arrow-right {
    @include small-desktop {
      display: none;
    }
  }

  &__link-logout {
    display: flex;
    justify-content: start;
    gap: 8px;
    color: color(soft-amethyst);
    cursor: pointer;
  }

  &__logout {
    color: color(soft-amethyst);
  }
}
</style>
