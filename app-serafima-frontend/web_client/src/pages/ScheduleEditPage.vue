<template>
  <q-page class="full-height flex no-wrap">
    <div class="width-full flex column no-wrap overflow-auto">
      <ser-breadcrumbs>
        <q-breadcrumbs>
          <q-breadcrumbs-el
            label="Расписания"
            icon="event"
            :to="{ name: 'schedule-table' }"
          />
          <q-breadcrumbs-el :label="pageTitle" />
        </q-breadcrumbs>
      </ser-breadcrumbs>
      <router-view
        v-model:pagination="pagination"
        :schedule="schedule"
        :tasks="tasks"
        :loading="isLoading"
        @on-update="fetchSchedule"
        @update:pagination="fetchSchedule"
      />
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';

import { useMainStore } from 'stores/mainStore';

import { fetchScheduleById } from 'src/api/schedule/api';

import { useNotify } from 'src/composables/useNotify';

import { ISchedule } from 'src/api/schedule/models';
import { IScheduleTaskResponse } from 'src/api/scheduleTasks/models';

const route = useRoute();
const { notifyError } = useNotify();
const mainStore = useMainStore();

const isLoading = ref(false);
const schedule = ref<ISchedule>();
const tasks = ref<IScheduleTaskResponse[]>();
// TODO: Перевести на работу с usePagination
const pagination = ref({
  sortBy: 'desc',
  descending: false,
  page: 1,
  rowsPerPage: 50,
  rowsNumber: 0,
});

const itemId = computed(() => route.params.id);
const isEdit = computed(() => Boolean(itemId.value));
const pageTitle = computed(() => {
  if (isEdit.value === true) {
    if (schedule.value) {
      return schedule.value.name;
    }

    return String(itemId.value);
  }

  return 'Создать';
});
const investmentProjectId = computed(() => mainStore.investmentProjectId);

const fetchSchedule = async () => {
  isLoading.value = true;

  try {
    const { page, rowsPerPage } = pagination.value;

    const {
      schedule: scheduleData,
      tasks: { items: tasksData, total_count: totalCount },
    } = await fetchScheduleById({
      id: String(itemId.value),
      investmentProjectId: investmentProjectId.value,
      pagination: { page, rowsPerPage },
    });

    schedule.value = scheduleData;
    tasks.value = tasksData;

    pagination.value.rowsNumber = totalCount;
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
};

const init = async () => {
  if (isEdit.value === false) {
    return;
  }

  fetchSchedule();
};

onMounted(init);

watch(
  () => route.params.id,
  async (newId, prevId) => {
    if (newId !== prevId) {
      init();
    }
  },
);
</script>

<style scoped lang="scss"></style>
