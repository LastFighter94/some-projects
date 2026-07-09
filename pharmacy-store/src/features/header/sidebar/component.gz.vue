<template>
  <div :class="b()">
    <div v-show="isVisibleTitle" ref="catalogTop" :class="b('top')">
      <UiIcon
        :class="b('back')"
        :name="IconName.ARROW_RIGHT_SEE_ALL"
        width="24"
        height="24"
        @click="back"
      />
      <h2 :class="b('title')">{{ sidebarTitle }}</h2>
    </div>
    <div
      :class="b('wrapper')"
      :style="{ height: `calc(100dvh - ${wrapperHeight}px)` }"
    >
      <div v-show="!isVisibleDetailBlock" :class="b('menu-container')">
        <!-- Верстка для мобилки -->
        <client-only>
          <div :class="b('mobile-row-block')">
            <!-- Вход и регистрация -->
            <div
              v-if="!userStore.isAuthorized && !isVisibleTitle"
              :class="b('row')"
              @click="emit('openSignInModal')"
            >
              <div :class="b('row-left')">
                <UiIcon
                  :class="b('row-icon')"
                  :name="IconName.PROFILE"
                  :is-filled="false"
                  width="24"
                  height="24"
                />
                <p :class="b('row-text')">Вход / Регистрация</p>
              </div>
              <div :class="b('row-right')">
                <UiIcon
                  :class="b('row-icon-see-all')"
                  :name="IconName.ARROW_RIGHT_SMALL"
                  width="24"
                  height="24"
                />
              </div>
            </div>
            <div
              v-else-if="userStore.isAuthorized && !isVisibleTitle"
              :class="b('row')"
              @click="openProfile"
            >
              <div :class="b('row-left')">
                <UiIcon
                  :class="b('row-icon')"
                  :name="IconName.PROFILE"
                  :is-filled="false"
                  width="24"
                  height="24"
                />
                <p :class="b('row-text')">Профиль</p>
              </div>
              <div :class="b('row-right')">
                <UiIcon
                  :class="b('row-icon-see-all')"
                  :name="IconName.ARROW_RIGHT_SMALL"
                  width="24"
                  height="24"
                />
              </div>
            </div>
            <div
              v-for="data in getData"
              :key="(data as IHeaderCatalogNavigations).title"
              :class="
                b('row', { profitable: isProfitable((data as MenuItem).name) })
              "
              @click="onToggleItem(data as MenuItem)"
            >
              <div :class="b('row-left')">
                <UiIcon
                  v-if="(data as IHeaderCatalogNavigations).iconName"
                  :class="b('row-icon')"
                  :name="
                    (data as IHeaderCatalogNavigations).iconName as IconName
                  "
                  :is-filled="(data as IHeaderCatalogNavigations).isFilled"
                  width="24"
                  height="24"
                />
                <p
                  :class="
                    b('row-text', {
                      'without-icon': !(data as IHeaderCatalogNavigations)
                        .iconName,
                    })
                  "
                >
                  {{
                    (data as IHeaderCatalogNavigations).title ||
                    (data as MenuItem).name
                  }}
                  <span
                    v-if="
                      (data as IHeaderCatalogNavigations).title ===
                        SidebarItemsNames.PROMOTIONS
                    "
                    :class="b('row-dot')"
                  />
                </p>
                <UiIcon
                  v-if="isProfitable((data as MenuItem).name)"
                  is-filled
                  :name="IconName.DISCOUNT"
                  width="17"
                  height="17"
                />
              </div>
              <div :class="b('row-right')">
                <UiIcon
                  v-if="!isProfitable((data as MenuItem).name)"
                  :class="b('row-icon-see-all')"
                  :name="IconName.ARROW_RIGHT_SMALL"
                  width="24"
                  height="24"
                />
              </div>
            </div>
          </div>
        </client-only>

        <!-- Верстка десктопа -->
        <div :class="b('desktop-row-block')">
          <NuxtLink
            v-for="(data, index) in menuItems"
            :key="index"
            :class="b('row', { profitable: isProfitable(data.name) })"
            :to="data.link"
            @mouseenter="onMouseenter(data)"
            @focus="onMouseenter(data)"
            @click="emit('closeCatalog')"
          >
            <div :class="b('row-left')">
              <p :class="b('row-text')">
                {{ (data as MenuItem).name }}
              </p>
              <UiIcon
                v-if="isProfitable((data as MenuItem).name)"
                is-filled
                :name="IconName.DISCOUNT"
                width="19"
                height="19"
              />
            </div>
            <div :class="b('row-right')">
              <UiIcon
                v-if="!isProfitable((data as MenuItem).name)"
                :class="b('row-icon-see-all')"
                :name="IconName.ARROW_RIGHT_SMALL"
                width="24"
                height="24"
              />
            </div>
          </NuxtLink>
        </div>
      </div>

      <div :class="b('phone')">
        <a :class="b('phone-link')" href="tel:+74996536277">
          <FormButton :block="true" :class="b('phone-button')">
            8 499 653 6 277
            <UiIcon :name="IconName.CALL" width="20" height="20" />
          </FormButton>
        </a>
      </div>

      <HeaderCatalogDetail
        v-if="isVisibleDetailBlock"
        :class="b('detail')"
        :data="detailData"
        @close-catalog="emit('closeCatalog')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { navigateTo } from 'nuxt/app';
import { FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import {
  HeaderCatalogNavigations,
  IHeaderCatalogNavigations,
  MenuItem,
  SidebarItemsNames,
} from '@/features/header/catalog/model';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { HeaderCatalogDetail } from '@/features/header/detail';
import {
  getMenuItems,
  getProfileMenuItems,
} from '@/features/header/catalog/menu-items.ts';
import { THEME } from '@/shared/lib/theme';
import { useCityStore } from '@/entities/city/store.ts';
import { useUserStore } from '@/entities/user';
import { routerPath } from '@/router';
import { useCartStore } from '@/entities/cart';

const emit = defineEmits([
  'onMouseenter',
  'openRegionModal',
  'closeCatalog',
  'openSignInModal',
]);

const {
  public: { theme },
} = useRuntimeConfig();

const cityStore = useCityStore();
const userStore = useUserStore();
const cartStore = useCartStore();

const isVisibleTitle = ref(false);
const isVisibleDetailBlock = ref(false);
const detailData = ref<MenuItem[]>([]);
const sidebarTitle = ref(SidebarItemsNames.CATALOG);
const menuItems = getMenuItems(theme as THEME);
const menuItemsProfile = getProfileMenuItems(theme as THEME);
const catalogTop = ref<HTMLDivElement>();
const wrapperHeight = ref(0);

function isProfitable(name: string) {
  return name === SidebarItemsNames.PROFITABLE;
}

onMounted(() => {
  wrapperHeight.value = getWrapperHeight();
});

function logout() {
  isVisibleTitle.value = false;
  emit('closeCatalog');
  userStore.clearUser();
  cartStore.fetchCart();
  navigateTo(routerPath.index());
}

// этот метод отрабатывает когда мы кликаем на меню
const onToggleItem = (data: IHeaderCatalogNavigations | MenuItem) => {
  const isDesktop = window.innerWidth > 960;

  // на десктопе только ссылки будут (клики это сразу переходы)
  if (isDesktop) {
    return;
  }

  if ((data as IHeaderCatalogNavigations).title === SidebarItemsNames.EXIT) {
    logout();
    return;
  }

  // будет переместить на конкретную страницу
  if (data.link) {
    navigateTo(data.link);
    emit('closeCatalog');
    return;
  }

  // кликнули на слово вход
  if ((data as IHeaderCatalogNavigations).id === 1) {
    emit('openSignInModal');

    return;
  }

  // кликнули на слово Каталог на 1м уровне
  if ((data as IHeaderCatalogNavigations).title === SidebarItemsNames.CATALOG) {
    sidebarTitle.value = (data as IHeaderCatalogNavigations)
      .title as SidebarItemsNames;
    isVisibleTitle.value = true;
    wrapperHeight.value = getWrapperHeight();
    return;
  }

  // кликнули на след уровень подменю
  if ((data as MenuItem).name && (data as MenuItem).items) {
    sidebarTitle.value = (data as MenuItem).name as SidebarItemsNames;
    isVisibleDetailBlock.value = true;
    detailData.value = (data as MenuItem).items as MenuItem[];
  }
};

const getWrapperHeight = () => {
  if (typeof document === 'undefined') {
    return 0;
  }

  const header = document.querySelector('.header-gz') as HTMLDivElement;
  if (isVisibleTitle.value && catalogTop.value && header) {
    return header.offsetHeight + catalogTop.value.offsetHeight;
  }

  return header.offsetHeight;
};

const onMouseenter = (data: MenuItem) => {
  emit('onMouseenter', data);
};

const back = () => {
  if (isVisibleDetailBlock.value) {
    isVisibleDetailBlock.value = false;
    sidebarTitle.value = SidebarItemsNames.CATALOG;

    return;
  }
  isVisibleTitle.value = false;
  wrapperHeight.value = getWrapperHeight();
};

const getData = computed<Array<IHeaderCatalogNavigations | MenuItem>>(() => {
  if (
    isVisibleTitle.value &&
    sidebarTitle.value === SidebarItemsNames.CATALOG
  ) {
    return menuItems;
  }

  if (
    isVisibleTitle.value &&
    sidebarTitle.value === SidebarItemsNames.PROFILE
  ) {
    return menuItemsProfile;
  }

  return HeaderCatalogNavigations;
});

function openProfile() {
  isVisibleTitle.value = true;
  sidebarTitle.value = SidebarItemsNames.PROFILE;
}

const { b } = useStyle('header-sidebar-gz');
</script>

<style scoped lang="scss">
$block: 'header-sidebar-gz';

.#{$block} {
  background-color: color(white-light);
  max-width: 288px;
  width: 100%;

  @include small-desktop {
    padding-right: 16px;
    border-right: 1px solid color(grey-whisper);
    padding-left: 40px;
    max-width: 330px;
  }

  &__top {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    border-bottom: 1px solid color(grey-whisper);
  }

  &__back {
    transform: rotate(180deg);
  }

  &__title {
    width: 176px;
    text-align: center;
    color: color(mine-shaft);
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
  }

  &__wrapper {
    position: relative;
    @include scrollbar;
    height: calc(100dvh - 56px);
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    @include small-desktop {
      padding-top: 20px;
      height: 100dvh;
    }
  }

  &__wrapper--catalog-opened {
    height: calc(100dvh - 130px);
  }

  &__mobile-row-block {
    @include small-desktop {
      display: none;
    }
  }

  &__desktop-row-block {
    display: none;

    @include small-desktop {
      display: block;
    }
  }

  &__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    color: color(mine-shaft);
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    padding: 12px 16px;
    cursor: pointer;
    border-bottom: 1px solid color(grey-whisper);
    text-decoration: none;

    @include small-desktop {
      border-bottom: none;
      padding: 8px 8px 8px 32px;

      @include hover {
        background-color: #e0f3ef;
      }
    }

    &:active {
      background-color: transparent;
    }

    &--is-region-row {
      @include small-desktop {
        display: none;
      }
    }

    &--profitable {
      padding: 12px 32px 12px 16px;

      @include tablet {
        padding: 8px 48px 8px 32px;
      }
    }
  }

  &__row-left {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
  }

  &__row-text {
    color: color(mine-shaft);
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    text-decoration: none;

    &--without-icon {
      margin-left: 32px;
    }
  }

  &__row-dot {
    display: inline-block;
    width: 11px;
    height: 11px;
    margin-left: 5px;
    background: color(supernova);
    border-radius: 10px;
  }

  &__row-icon {
    color: color(mine-shaft);

    @include desktop {
      display: none;
    }
  }

  &__row-right {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__row-right-count {
    color: color(primary);
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
  }

  &__row-icon-see-all {
    color: color(grey-nobel);
  }

  &__phone {
    position: relative;
    bottom: 48px;
    padding: 20px 16px;

    @include small-desktop {
      display: none;
    }
  }

  &__phone-button {
    position: relative;
    width: 100%;
    height: 48px;
    border-radius: 6px;
    gap: 20px;
  }

  :deep(.form-button--theme--gz.form-button--size--medium) {
    @include fontMedRegular;
    line-height: 24px;
  }
}
</style>
