<template>
  <q-page class="full-height flex no-wrap">
    <ser-aside-navigation :navigation="navigation" />
    <div class="width-full flex column no-wrap overflow-auto">
      <router-view />
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';

import { fetchSchedules } from 'src/api/schedule/api';

import { useMainStore } from 'stores/mainStore';
import { useNotify } from 'src/composables/useNotify';

import { ISchedule } from 'src/api/schedule/models';

const mainStore = useMainStore();
const { notifyError } = useNotify();

const schedules = ref<ISchedule[]>([]);

const investmentProjectId = computed(() => mainStore.investmentProjectId);
const schedulesNavigation = computed(() =>
  schedules.value.map((item) => ({
    label: item.name,
    key: `schedule_${item.id}`,
    children: [
      {
        label: 'Настройки',
        key: `schedule_${item.id}_settings`,
        icon: 'settings',
        exact: true,
        to: {
          name: 'schedule-edit',
          params: {
            id: item.id,
          },
        },
      },
      {
        label: 'Задачи',
        key: `schedule_${item.id}_tasks`,
        icon: 'task',
        to: {
          name: 'schedule-edit-tasks',
          params: {
            id: item.id,
          },
        },
      },
    ],
  })),
);
const navigation = computed(() => [
  {
    label: 'Расписания',
    key: 'schedule-table',
    to: { name: 'schedule-table' },
    exact: true,
    expanded: true,
    children: schedulesNavigation.value,
  },
]);

const fetchData = async () => {
  try {
    const response = await fetchSchedules({
      investmentProjectId: investmentProjectId.value,
    });

    schedules.value = response?.items ?? [];
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  }
};

const init = async () => {
  fetchData();
};

onMounted(init);
</script>
