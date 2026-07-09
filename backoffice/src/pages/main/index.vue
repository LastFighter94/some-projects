<template>
  <div :class="b()">
    <div :class="b('column')" v-for="(columnItems, columnIndex) in groupedMenuItems" :key="columnIndex">
      <menuSection v-for="item in columnItems" :key="item.id" :menu-item="item" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useStyle } from '@/utils/style';
import { menuSection } from './menu-section';
import { MenuItem } from '@/components/layouts/default/components/menu/model.ts';
import { Roles } from '@/router/model.ts';
import { useUserStore } from '@/store/user.ts';
import { translate } from '@/utils/i18n.ts';
import { id } from '@/helpers/index.ts';
import { columns as AdministrationMenuColumns } from '@/pages/administration/model.ts';

const userStore = useUserStore();
const userRoleName = userStore.user?.roles ? userStore.user?.roles[0]?.name : '';
const menuItems = ref<MenuItem[]>([]);
// Кол-во колонок в ряд
const maxColumnCount = ref(4);

onMounted(async () => {
  const { leftMenuItems } = await import('@/components/layouts/default/components/menu/model.ts');
  const administrationMenuItem = leftMenuItems.find((item) => item.name === translate('menu.administration'));

  if (administrationMenuItem) {
    administrationMenuItem.items = [];

    AdministrationMenuColumns.forEach((column) => {
      column.forEach((item) => {
        const hasAccess = userRoleName && item.roles.includes(userRoleName as Roles);
        const children = item.childrens || [];

        if (hasAccess) {
          const newItem = {
            id: id(),
            name: item.title,
            url: item.url,
            roles: item.roles,
            items: children.length ? children.map((child) => ({
              id: id(),
              name: child.title,
              url: child.url,
              roles: item.roles,
            })) : [],
          };

          administrationMenuItem.items?.push(newItem as MenuItem);
        }
      });
    });
  }

  menuItems.value = leftMenuItems.map((item) => {
    const hasAccess = userRoleName && item.roles.includes(userRoleName as Roles);
    return hasAccess ? { ...item } : null;
  }).filter((item): item is MenuItem => item !== null && item.name !== translate('menu.main'));
});

// Распределяем элементы по {maxColumnCount} колонкам равномерно
const groupedMenuItems = computed(() => {
  const columnCount = Math.min(menuItems.value.length, maxColumnCount.value);
  if (columnCount === 0) return [];
  const groups: MenuItem[][] = Array.from({ length: columnCount }, () => []);
  const itemsPerColumn = Math.floor(menuItems.value.length / columnCount);
  const remainder = menuItems.value.length % columnCount;
  let currentIndex = 0;
  // Распределяем элементы по колонкам
  for (let i = 0; i < columnCount; i += 1) {
    // Сравниваем с индексом колонки, чтобы распределить остаток
    const currentColumnCount = itemsPerColumn + (i < remainder ? 1 : 0);
    groups[i] = menuItems.value.slice(currentIndex, currentIndex + currentColumnCount);
    currentIndex += currentColumnCount;
  }
  // Проверяем количество подпунктов в каждой колонке
  const subItemCounts = groups.map((group) => group.reduce((sum, item) => sum + (item.items?.length || 0), 0));
  // Переносим элементы, если в одной колонке больше подпунктов
  for (let i = 0; i < columnCount - 1; i += 1) {
    // Если текущая колонка имеет больше подпунктов, чем следующая
    if (subItemCounts[i] > subItemCounts[i + 1] + 1) {
      const itemToMove = groups[i].pop(); // Убираем последний элемент из текущей колонки
      if (itemToMove) {
        groups[i + 1].unshift(itemToMove); // Добавляем его в начало следующей колонки
        // Обновляем количество подпунктов
        subItemCounts[i] -= (itemToMove.items?.length || 0);
        subItemCounts[i + 1] += (itemToMove.items?.length || 0);
      }
    }
  }
  return groups;
});

const { b } = useStyle('main-nav');
</script>

<style scoped lang="scss">
.main-nav {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(v-bind(maxColumnCount), 1fr);

  &__column {
    display: grid;
    gap: 16px;
    height: fit-content;
  }
}

</style>
