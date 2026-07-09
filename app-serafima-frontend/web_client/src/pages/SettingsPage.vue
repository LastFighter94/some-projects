<template>
  <q-page class="full-height">
    <div class="full-height row no-wrap">
      <ser-aside-navigation :navigation="navigation" />

      <div class="full-width full-height overflow-auto">
        <Suspense>
          <router-view />
        </Suspense>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

import { useStore } from 'src/stores/useStore';

interface INavigationItem {
  label: string;
  key: string;
  to?: string;
  icon?: string;
  permission?: string;
  children?: INavigationItem[];
}

const { userStore } = useStore();

const items = ref<INavigationItem[]>([
  {
    label: 'Управление доступом',
    key: 'access-control',
    permission: 'dev_perm',
    children: [
      {
        label: 'Роли пользователя',
        key: 'roles',
        to: '/settings/roles',
        icon: 'badge',
      },
      {
        label: 'Справочник пользователей',
        key: 'settings-responsible-users',
        to: '/settings/responsible',
        icon: 'account_circle',
        permission: 'users_read',
      },
    ],
  },
  {
    label: 'Справочник категорий',
    key: 'parser-categories',
    to: '/settings/parser-categories',
  },
  {
    label: 'Справочник направлений',
    key: 'parser-categories',
    to: '/settings/directions',
  },
  {
    label: 'Справка добычи УВС - группы',
    key: 'mining-information-groups',
    to: '/settings/mining-information-groups',
    permission: 'mining_inform_group_read',
  },
  {
    label: 'Справка объектов ПП',
    key: 'pp-products-objects',
    to: '/settings/pp-products-objects',
    permission: 'mining_inform_group_read',
  },
  {
    label: 'Расписание загрузки документов',
    key: 'upload-schedule-calendar',
    to: '/settings/upload-schedule-calendar',
  },
]);

const getNavigationByPermissions = (
  nav: INavigationItem[],
): INavigationItem[] => {
  const getAccumResult = (accum: INavigationItem[], item: INavigationItem) => {
    if (item.children && item.children.length > 0) {
      return [
        ...accum,
        {
          ...item,
          children: getNavigationByPermissions(item.children),
        },
      ];
    }

    return [...accum, item];
  };

  return nav.reduce((accum: INavigationItem[], item: INavigationItem) => {
    if (!item.permission) {
      return getAccumResult(accum, item);
    }

    if (userStore.permissionsArray.includes(item.permission) === false) {
      return accum;
    }

    return getAccumResult(accum, item);
  }, []);
};

const navigation = computed(() => getNavigationByPermissions(items.value));
</script>
