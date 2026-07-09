<template>
  <div :class="b()">
    <div v-show="!isVisibleDetailBlock && !isClickedProfile" :class="b('top')">
      <div
        v-if="!userStore.isAuthorized"
        :class="[b('top-item'), b('top-item-registration')]"
        @click="emit('openSignInModal')"
      >
        <UiIcon
          :name="IconName.PROFILE"
          :class="b('top-item-icon')"
          width="20"
          height="20"
        />
        <div>
          <p :class="b('top-item-text')">Войти</p>
          <p :class="[b('top-item-text'), b('registration-text')]">
            Зарегистрироваться
          </p>
        </div>
      </div>
      <div
        v-else
        :class="[b('top-item'), b('top-item-registration')]"
        @click="openProfile"
      >
        <div style="width: 20px">
          <UiIcon
            :name="IconName.PERSON_CIRCLED"
            width="14"
            height="14"
            :class="b('person-icon')"
          />
        </div>

        <div>
          <p :class="b('profile-link')">
            {{ userData }}
          </p>
        </div>
      </div>

      <div :class="b('top-item')">
        <UiIcon
          :name="IconName.CALL"
          :class="b('top-item-icon')"
          width="20"
          height="20"
        />
        <a href="tel:+74957976336" :class="b('top-item-text')">8 495 7976336</a>
      </div>
    </div>
    <div
      v-if="!isClickedProfile"
      :class="b('wrapper', { detail: isVisibleDetailBlock })"
    >
      <div v-show="!isVisibleDetailBlock">
        <!-- Верстка для мобилки -->
        <client-only>
          <div :class="b('mobile-row-block')">
            <div :class="b('row')">
              <p :class="b('row-text-mobile')">КАТАЛОГ</p>
            </div>
            <div :class="b('rows')">
              <div
                v-for="(data, index) in menuItems"
                :key="index"
                :class="b('row')"
                @click="onToggleItem(data)"
              >
                <div :class="b('row-left')">
                  <p :class="b('row-text-mobile')">
                    {{ data.name }}
                  </p>
                  <UiIcon
                    v-if="isProfitable((data as MenuItem).name)"
                    is-filled
                    :name="IconName.DISCOUNT"
                    width="15"
                    height="15"
                  />
                </div>
                <UiIcon
                  v-if="!isProfitable((data as MenuItem).name)"
                  :class="b('row-icon-see-all')"
                  :name="IconName.ARROW_RIGHT_SMALL"
                  width="24"
                  height="24"
                />
              </div>
            </div>

            <div :class="b('mobile-links-block')">
              <NuxtLink
                v-for="(link, index) in headerLineLinksGz366()"
                :key="index"
                :to="link.href"
                :class="b('link')"
                @click="emit('closeCatalog')"
              >
                {{ link.name }}
              </NuxtLink>
            </div>
          </div>
        </client-only>

        <!-- Верстка десктопа -->
        <div :class="b('desktop-row-block')">
          <NuxtLink
            v-for="(data, index) in menuItems"
            :key="index"
            :class="b('row')"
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
            <UiIcon
              :class="b('row-icon-see-all')"
              :name="IconName.ARROW_RIGHT_SMALL"
              width="24"
              height="24"
            />
          </NuxtLink>
        </div>
      </div>
      <HeaderCatalogDetail
        v-if="isVisibleDetailBlock"
        :class="b('detail')"
        :data="detailData"
        :title="selectedDataName"
        @close-catalog="emit('closeCatalog')"
        @back="closeCatalogDetail"
      />
    </div>
    <div
      v-if="isClickedProfile && userStore.isAuthorized"
      :class="b('profile-block')"
    >
      <div
        :class="b('profile-block__header')"
        @click="isClickedProfile = false"
      >
        <UiIcon
          :class="b('profile-block__back')"
          :name="IconName.ARROW_RIGHT_SMALL"
          width="20"
          height="20"
        />
        <h2 :class="b('profile-block__user-name')">{{ userData }}</h2>
      </div>
      <div :class="b('profile-block__menu')">
        <div
          v-for="profileItem in menuItemsProfile"
          :key="(profileItem as IHeaderCatalogNavigations).title"
          :class="b('profile-block__menu-item')"
          @click="onToggleProfileItem(profileItem as IHeaderCatalogNavigations)"
        >
          {{ (profileItem as IHeaderCatalogNavigations).title }}
        </div>
      </div>
    </div>

    <div :class="b('close-block')" @click="emit('closeCatalog')">
      <UiIcon :name="IconName.CLOSE" width="14" height="14" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRuntimeConfig, navigateTo } from 'nuxt/app';
import { headerLineLinksGz366 } from '@/features/header/line/model';
import { useStyle } from '@/shared/lib/style';
import {
  IHeaderCatalogNavigations,
  MenuItem,
  SidebarItemsNames,
} from '@/features/header/catalog/model';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { HeaderCatalogDetail } from '@/features/header/detail';
import { useCityStore } from '@/entities/city/store.ts';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import {
  getMenuItems,
  getProfileMenuItems,
} from '@/features/header/catalog/menu-items.ts';
import { THEME } from '@/shared/lib/theme';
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

const isVisibleDetailBlock = ref(false);
const detailData = ref<MenuItem[]>([]);
const selectedDataName = ref('');
const isClickedProfile = ref(false);

const storeCount = computed(() => {
  return declensionOfNum(cityStore.activeStoreCount as number, [
    'аптека',
    'аптеки',
    'аптек',
  ]);
});

const userData = computed(
  () =>
    userStore.data?.firstName ||
    userStore.data?.phone ||
    userStore.data?.email ||
    userStore.data?.id,
);

const menuItems = computed(() => {
  return getMenuItems(theme as THEME);
});

const menuItemsProfile = computed(() => {
  return getProfileMenuItems(theme as THEME);
});

const onToggleItem = (data: MenuItem) => {
  const isDesktop = window.innerWidth > 960;
  const { items } = data;
  const { name } = data;

  // будет переместить на конкретную страницу
  if (data.link) {
    navigateTo(data.link);
    emit('closeCatalog');
    return;
  }

  if (items?.length && !isDesktop) {
    detailData.value = items;
    selectedDataName.value = name;

    isVisibleDetailBlock.value = true;
  }
};

function logout() {
  isClickedProfile.value = false;
  emit('closeCatalog');
  userStore.clearUser();
  cartStore.fetchCart();
  navigateTo(routerPath.index());
}

function onToggleProfileItem(data: IHeaderCatalogNavigations) {
  if (data.title === SidebarItemsNames.EXIT) {
    logout();
  }

  navigateTo(data.link);
  emit('closeCatalog');
}

function isProfitable(name: string) {
  return name === SidebarItemsNames.PROFITABLE;
}

function closeCatalogDetail() {
  isVisibleDetailBlock.value = false;
}

function openProfile() {
  closeCatalogDetail();
  isClickedProfile.value = true;
}

const onMouseenter = (data: MenuItem) => {
  emit('onMouseenter', data);
};
const { b } = useStyle('header-sidebar-366');
</script>

<style scoped lang="scss">
$block: 'header-sidebar-366';

.#{$block} {
  background-color: color(white-light);
  max-width: 380px;
  width: 100%;
  height: 100dvh;
  border-right: 1px solid #bfbfbf;
  position: relative;

  @include small-desktop {
    background-color: color(grey-wild-sand);
    width: 300px;
    border: none;
  }

  &__profile-block {
    &__header {
      display: flex;
      padding: 5px 15px 10px 15px;
      margin-top: 10px;
    }

    &__back {
      transform: rotate(180deg);
      color: color(grey-dark-silver);
    }

    &__user-name {
      @include fontBold18;
      text-transform: uppercase;
      line-height: 19px;
    }

    &__menu-item {
      font-size: 14px;
      padding: 12px 15px 12px 36px;
    }
  }

  &__top {
    display: flex;
    padding: 16px;
    border-bottom: 1px solid #bfbfbf;
    flex-direction: column;
    border-top: 1px solid color(grey-whisper);

    @include small-desktop {
      display: none;
      border-bottom: 1px solid color(grey-whisper);
      border-top: none;
    }
  }

  &__person-icon {
    color: color(grey-silver);
    position: relative;
    left: 2px;
  }

  &__profile-link {
    @include fontBoldCapture;
    line-height: 16px;
    text-decoration: none;
    color: color(primary);
  }

  &__top-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 5px 0;
  }

  &__top-item-registration {
    align-items: flex-start;
  }

  &__top-item-icon {
    color: #c0c0c0;
  }

  &__top-item-text {
    color: color(mine-shaft);
    text-decoration: none;
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
  }

  &__registration-text {
    margin-top: 10px;
  }

  &__arrow-right {
    color: color(grey-nobel);
  }

  &__location {
    color: color(mine-shaft);
    font-size: 14px;
    font-weight: 700;
    line-height: 20px;
  }

  &__pharmacy-count {
    color: color(mine-shaft);
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
  }

  &__wrapper {
    height: calc(100dvh - 288px);

    @include scrollbar;

    @include small-desktop {
      height: calc(100dvh - 155px);
      padding: 20px 8px 20px 40px;
    }
  }

  &__wrapper--detail {
    height: 100%;
  }

  &__mobile-row-block {
    @include small-desktop {
      display: none;
    }
  }

  &__rows {
    padding-bottom: 15px;
  }

  &__mobile-links-block {
    @include fontCapture(19px);
    display: flex;
    flex-direction: column;
    padding: 15px 16px 0 16px;
    border-top: 1px solid #bfbfbf;
  }

  &__desktop-row-block {
    display: none;

    @include small-desktop {
      display: block;
    }
  }

  &__row {
    @include fontRegular;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    color: color(mine-shaft);
    padding: 5px 16px;
    cursor: pointer;
    text-decoration: none;

    @include hover {
      background-color: color(primary);
      color: color(white-light);
    }

    @include small-desktop {
      border-bottom: none;
      padding: 12px 16px;
    }
  }

  &__link {
    padding: 5px 0;
    text-decoration: none;
    color: color(mine-shaft);
  }

  &__row-left {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__row-text-mobile {
    @include fontBoldCapture(19px);
    color: inherit;
    text-decoration: none;

    @include small-desktop {
      @include fontBoldRegular;
    }
  }

  &__row-icon-see-all {
    color: color(grey-nobel);
    @include small-desktop {
      display: none;
    }
  }

  &__row-icon {
    color: color(mine-shaft);
  }

  &__action {
    padding: 0 16px;
    margin-top: 12px;

    @include small-desktop {
      display: none;
    }
  }

  &__button {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
  }

  &__action-text {
    color: color(white-light);
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    text-decoration: none;
  }

  &__action-icon {
    color: color(white-light);
  }

  &__close-block {
    position: absolute;
    background: color(white-light);
    right: 0;
    top: 1px;
    padding: 10px 15px;
    box-shadow: 5px 0 15px 0 rgba(0, 0, 0, 0.08);
    z-index: 100;

    @include tablet {
      display: none;
    }
  }
}
</style>
