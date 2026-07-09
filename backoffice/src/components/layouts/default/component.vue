<template>
  <div :class="b({ 'is-small-menu': isSmallMenu })">
    <div :class="b('menu')">
      <div @click="onClickTitle" :class="b('title')">
        <div :class="b('logo')">
          <div
            :class="b('logo-img')"
          />
          {{ isSmallMenu ? '' : 'Flex sale platform' }}
        </div>

        <div
          @click="isSmallMenu = !isSmallMenu"
          :class="b('menu-size-btn')"
        >
          <uiIcon
            :name="isSmallMenu ? 'chevron-right' : 'chevron-left'"
            :class="b('chevron-icon')"
          />
        </div>
      </div>
      <mainLayoutMenu :is-small-menu="isSmallMenu" />
    </div>
    <div :class="b('content')">
      <div :class="b('user-panel')">
        <mainLayoutUserPanel />
      </div>
      <div :class="b('inner')">
        <slot />
      </div>
      <div :class="b('footer')">
        © {{ currentYear }} Flex Sale Platform
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useStyle } from '@/utils/style.ts';
import { mainLayoutMenu } from '@/components/layouts/default/components/menu';
import { mainLayoutUserPanel } from '@/components/layouts/default/components/user-panel';
import { uiIcon } from '@/components/ui/icon';
import { RouterNames } from '@/router/model';

const router = useRouter();

const { b } = useStyle('default-layout');

const isSmallMenu = ref(false);

const currentYear = new Date().getFullYear();

function onClickTitle() {
  router.push({
    name: RouterNames.home,
  });
}

onMounted(() => {
  // в сторибуке нам не нужно добавлять класс default-layout
  if (document.body.classList.contains('sb-show-main')) {
    return;
  }

  document.body.classList.add('default-layout');
});

onBeforeUnmount(() => {
  document.body.classList.remove('default-layout');
});
</script>

<style scoped lang="scss">
.default-layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 250px 1fr;
  background-color: color(secondary-gray-1);
  transition: grid-template-columns 0.25s;
  overflow-x: visible;

  &--is-small-menu {
    grid-template-columns: 100px 1fr;
  }

  &__title {
    @include fontBold18;
    position: relative;
    margin-bottom: 28px;
    user-select: none;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
  }

  &__logo {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  &__menu-size-btn {
    position: absolute;
    top: 0;
    right: -24px;
    background: color(primary-blue);
    border-radius: 50%;
    border: 4px solid color(secondary-gray-1);
    height: 30px;
    width: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 1;
  }

  &__menu {
    @include scrollbar(#9CA1AD);

    position: relative;
    max-height: 100vh;
    background-color: color(primary-black);
    color: color('white');
    padding: 18px calc(16px - var(--scroll-width)) 18px 16px;
    user-select: none;
    overflow: visible !important;
    min-height: fit-content;
  }

  &__content {
    @include scrollbar(#9CA1AD);

    position: relative;
    max-height: 100vh;

    display: flex;
    flex-direction: column;
  }

  &__user-panel {
    padding: 12px calc(20px - var(--scroll-width)) 20px 20px;
  }

  &__footer {
    @include font12;

    padding: 16px 32px;
    border-top: 1px solid color(secondary-gray-2);
    color: color(secondary-gray-3);
    text-transform: uppercase;
  }

  &__inner {
    padding: 8px calc(20px - var(--scroll-width)) 24px 20px;
    flex: 1;
  }

  &__logo-img {
    width: 27px;
    height: 33.75px;
    background: url('/images/fs-logo.png') center center no-repeat;
    background-size: cover;
  }
}
</style>

<style lang="scss">
.default-layout {
  overflow: visible;
  height: 100vh;
}
</style>
