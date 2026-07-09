<template>
  <div :class="b()">
    <mainLayoutMenuSearch v-if="!isSmallMenu" @search="onSearch" />

    <div
      v-for="item in filteredMenuItems"
      :key="item.id"
      :class="b('main-item')">
      <div v-if="isActive(item.url)" :class="b('blue-line')" />

      <!-- Категории -->
      <div
        :class="b('main-item-name', { 'is-open': isOpen(item), 'is-active': isActive(item.url) })"
        :data-selenium-id="formSeleniumId(item.url)"
        @click="onItemClicked(item)">
        <ui-icon
          v-if="item.icon"
          :class="b('icon')"
          :name="item.icon"
          :size="isActive(item.url) ? 18 : 16"
        />
        <div v-if="!isSmallMenu">
          <span v-html="highlightText(item.name, searchQuery)" />
        </div>
        <div v-if="item.items && item.items.length">
          <ui-icon :class="b('right-icon', { rotate: isOpen(item) })" name="chevron-right" :size="16" />
        </div>
      </div>

      <!-- Дополнительное меню -->
      <div
        v-if="item.items && item.items.length"
        :class="b('sub-container', { 'is-open': isOpen(item) })">
        <div :class="b('sub-container-inner', { 'is-main-level': true })">
          <div :class="b('sub-container-inner-2')">
            <div
              v-for="subitem in item.items"
              :key="subitem.id"
              :class="b('sub-item')"
            >
              <!-- Пункты меню -->
              <div
                :class="b('sub-item-name', {
                  'is-open': isOpen(subitem),
                  'is-active': isActive(subitem.url),
                  'bg-color': Boolean(isActive(subitem.url) && !subitem?.items?.length),
                })"
                :data-selenium-id="formSeleniumId(subitem.url)"
                @click="onItemClicked(subitem)"
              >
                <div v-if="!isSmallMenu" :class="b('circle')" />
                <div>
                  <span v-html="highlightText(subitem.name, searchQuery)" />
                </div>
                <div v-if="subitem.items && subitem.items.length">
                  <ui-icon :class="b('right-icon', { rotate: isOpen(subitem) })" name="chevron-right" :size="16" />
                </div>
              </div>

              <!-- Под меню -->
              <div
                v-if="subitem.items && subitem.items.length"
                :class="b('sub-container', { 'is-open': isOpen(subitem) })">
                <div :class="b('sub-container-inner')">
                  <div
                    v-for="child in subitem.items"
                    :key="child.id"
                    :class="b('sub-item')"
                  >
                    <!-- Пункты меню 2 -->
                    <div
                      :class="b('sub-item-name-2', {
                        margin: true,
                        'is-active': isActive(child.url),
                        'bg-color': isActive(child.url),
                      })"
                      :data-selenium-id="formSeleniumId(child.url)"
                      @click="onItemClicked(child)"
                    >
                      <div>
                        <span v-html="highlightText(child.name, searchQuery)" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Линия разделения -->
              <div v-if="subitem.showSeparateLine" :class="b('separate-line')" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { leftMenuItems, MenuItem } from '@/components/layouts/default/components/menu/model.ts';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import { useUserStore } from '@/store/user';
import { Roles } from '@/router/model.ts';
import { mainLayoutMenuSearch } from '@/components/layouts/default/components/search';

const props = defineProps({
  isSmallMenu: {
    type: Boolean,
    default: false,
  },
});

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();
const userRoleName = userStore.user?.roles ? userStore.user?.roles[0]?.name : '';

const isOpenedMenu = ref<{[key: string]: boolean}>({});
const tempOpenedMenu = ref<{[key: string]: boolean}>({});
const searchQuery = ref('');

const filteredMenuItems = computed(() => {
  return menuItems
    .map((item: MenuItem) => {
      const matchesItem = item.name.toLowerCase().includes(searchQuery.value.toLowerCase());
      const matchesSubItems = item.items?.some((subItem) => subItem.name.toLowerCase().includes(searchQuery.value.toLowerCase())) || false;
      isOpenedMenu.value[item.id] = searchQuery.value.length > 0 && (matchesItem || matchesSubItems);

      if (!matchesItem && !matchesSubItems) {
        return null;
      }

      const filteredItems = item.items?.filter((subItem: MenuItem) => subItem.name.toLowerCase().includes(searchQuery.value.toLowerCase())) || [];

      return {
        ...item,
        items: filteredItems.length > 0 ? filteredItems : item.items,
      } as MenuItem;
    })
    .filter((item): item is MenuItem => item !== null);
});

function onSearch(query: string) {
  searchQuery.value = query;
}

function highlightText(text: string, query: string) {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, 'gi');

  return text.replace(regex, '<span class="main-menu-highlight">$1</span>');
}

const menuItems = leftMenuItems.map((item) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function processItem(menuItem: MenuItem, parent: MenuItem | null = null) {
    // if (parent) {
    //   menuItem.url = `${parent.url}${menuItem.url}`;
    // }

    const hasAccess = userRoleName && menuItem.roles.includes(userRoleName as Roles);

    if (menuItem.items && menuItem.items.length) {
      menuItem.items = menuItem.items.map((subItem: MenuItem) => processItem(subItem, menuItem)).filter((subItem): subItem is MenuItem => subItem !== null);
    }

    if (!hasAccess) {
      return null; // Не отрисовываем, если нет прав доступа
    }

    if (isActive(menuItem.url)) {
      isOpenedMenu.value[menuItem.id] = true;
    }

    return menuItem;
  }

  return processItem({ ...item } as MenuItem);
}).filter((item): item is MenuItem => item !== null);

function onItemClicked(item: MenuItem) {
  if (item.items && item.items.length) {
    isOpenedMenu.value[item.id] = !isOpenedMenu.value[item.id];
    return;
  }

  if (item.url) {
    router.push(item.url);
  }
}

function isActive(url: string) {
  if (url === '/') {
    return route.path === url;
  }

  return route.path.startsWith(url);
}

function isOpen(item: MenuItem) {
  return isOpenedMenu.value[item.id];
}

function formSeleniumId(url: string) {
  const paths = url.replace(/ /g, '').trim().split('/').filter(Boolean);
  return `menu-${paths.join('-')}`;
}

watch(() => props.isSmallMenu, () => {
  if (props.isSmallMenu) {
    tempOpenedMenu.value = {
      ...isOpenedMenu.value,
    };

    isOpenedMenu.value = {};
  } else if (Object.keys(tempOpenedMenu.value).length) {
    isOpenedMenu.value = {
      ...tempOpenedMenu.value,
    };

    tempOpenedMenu.value = {};
  }
});

const { b } = useStyle('default-layout-menu');
</script>

<style scoped lang="scss">
$block: 'default-layout-menu';

.#{$block} {
  display: block;

  &__main-item-name {
    @include font14;

    display: grid;
    grid-template-columns: 16px 1fr 16px;
    grid-column-gap: 8px;
    align-items: center;
    transition: color 0.25s;
    padding: 8px;
    text-decoration: none;
    color: inherit;
    line-height: 24px;

    @include hover {
      cursor: pointer;
      color: color(secondary-gray-3);
    }

    &--is-open {
      & .#{$block} {
        &__right-icon {
          transform: rotate(-90deg);
        }
      }
    }

    &--is-active {
      @include fontSemi15;

      background-color: color(primary-blue);
      letter-spacing: -0.45px;
      border-radius: 8px;
      padding: 8px 4px;

      @include hover {
        color: color('white');
      }
    }
  }

  &__main-item {
    position: relative;
  }

  &__blue-line {
    position: absolute;
    right: -15px;
    width: 4px;
    height: 40px;
    border-radius: 4px 0 0 4px;
    background-color: color(primary-blue);
  }

  &__main-item + &__main-item {
    margin-top: 4px;
  }

  &__right-icon {
    width: 16px;
    transition: transform 0.25s;

    &--rotate {
      transform: rotate(-90deg);
    }
  }

  &__sub-container {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.25s ease-out;
    padding-top: 2px;

    &--is-open {
      grid-template-rows: 1fr;
    }

    &--margin {
      margin-left: 13px;
    }
  }

  &__sub-container-inner {
    overflow: hidden;
  }

  &__sub-container-inner-2 {
    margin-top: 4px;
    padding: 8px 0;
    border-radius: 4px;
    background-color: color('black', 0.15);
  }

  &__sub-item + &__sub-item {
    margin-top: 8px;
  }

  &__sub-item-name,
  &__sub-item-name-2 {
    display: grid;
    grid-template-columns: 13px 1fr auto;
    align-items: center;
    padding: 5px 0 5px 20px;

    @include hover {
      cursor: pointer;
      color: color(secondary-gray-3);
    }

    &--is-active {
      @include fontSemi14;

      & .#{$block} {
        &__circle {
          box-shadow: 0 0 0 2px color(primary-blue);
          filter: drop-shadow(0px 2px 6px rgba(46, 101, 243, 0.40));
        }
      }
    }

    &--bg-color {
      background-color: color(primary-blue, 0.2);
    }
  }

  &__sub-item-name-2 {
    grid-template-columns: 1fr auto;

    &--margin {
      padding: 5px 0 5px 33px;
    }
  }

  &__circle {
    width: 5px;
    height: 5px;
    background-color: color('white');
    border-radius: 100%;
  }

  &__separate-line {
    margin: 8px 0;
    height: 2px;
    background-color: color(primary-blue, 0.2);
  }
}
</style>

<style lang="scss">
.main-menu-highlight {
  color: color('primary-blue');
}
</style>
