<template>
  <div class="full-height q-pa-lg">
    <ErrorData v-if="error" :error="error" />
    <template v-else>
      <div class="row justify-between items-center q-mb-lg">
        <div class="flex q-gutter-x-md">
          <SerSelect
            dense
            v-model="month"
            emit-value
            map-options
            :options="monthsOptions"
          />
          <SerSelect dense v-model="year" emit-value :options="yearsOptions" />
        </div>
        <UserInput
          v-model="search"
          placeholder="Найти"
          class="search bg-form-input text-tertiary"
          search-input
          with-icon
        />
      </div>
      <UploadScheduleCalendarTable
        :rows="tableData"
        :loading="isLoading"
        :search="search"
        @select="currentItem = $event"
      />
      <UploadScheduleCalendarDialog
        v-if="currentItem"
        :item="currentItem"
        @update:model-value="currentItem = null"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { getCalendarData } from 'src/api/calendar/api';
import { CalendarData } from 'src/api/calendar/models';
import { ScheduleTableItem } from 'src/components/settings/upload-schedule-calendar/models';
import { ref, onMounted, computed, watch } from 'vue';
import { fullMonthName } from 'src/common/library/month';
import dayjs from 'dayjs';

const scheduleData = ref<CalendarData[]>([]);
const error = ref<null | unknown>(null);
const isLoading = ref(false);

const currentItem = ref<null | ScheduleTableItem>(null);
const search = ref<string>('');

const month = ref<number>(new Date().getMonth() + 1);
const monthsOptions = fullMonthName.map((label, idx) => ({
  value: idx + 1,
  label,
}));

const currentYear = new Date().getFullYear();
const year = ref(currentYear);
const yearsOptions = Array.from(
  { length: 5 },
  (_, idx) => currentYear - idx,
).map((el) => el.toString());

const tableData = computed<ScheduleTableItem[]>(() => {
  const result: ScheduleTableItem[] = [];
  scheduleData.value?.forEach((el) => {
    // df_catalogs
    el.df_catalogs?.forEach((catalog) => {
      const row: ScheduleTableItem = {
        id: catalog.id,
        date: el.current_date,
        object_type: 'ДФ каталог',
        object_name: catalog.name ?? '',
        responsible: catalog.responsible_users ?? [],
        department: catalog.source_department ?? '',
        owners: [],
      };
      result.push(row);
    });

    // df_plan_catalogs
    el.df_plan_catalogs?.forEach((catalog) => {
      const row: ScheduleTableItem = {
        id: catalog.id,
        date: el.current_date,
        object_type: 'ДФ план',
        object_name: catalog.description,
        responsible: catalog.responsible_users ?? [],
        department: catalog.source_department ?? '',
        owners: [],
      };
      result.push(row);
    });

    // camunda_reports
    el.camunda_reports?.forEach((report) => {
      const row: ScheduleTableItem = {
        id: report.id,
        date: el.current_date,
        object_type: 'Поручение Camunda',
        object_name: report.file_name,
        responsible: report.plan_responsible_users ?? [],
        department: '',
        owners: report.owners,
      };
      result.push(row);
    });

    // plan_reports
    el.plan_reports?.forEach((report) => {
      const row: ScheduleTableItem = {
        id: report.id,
        date: el.current_date,
        object_type: 'План',
        object_name: report.file_name,
        responsible: report.responsible_users ?? [],
        department: '',
        owners: [],
      };
      result.push(row);
    });
  });
  return result;
});

async function fetchData() {
  isLoading.value = true;

  try {
    const startDate = dayjs(`${year.value}/${month.value}/01`).format(
      'YYYY-MM-DD',
    );
    const endDate = dayjs(`${year.value}/${month.value}/01`)
      .add(1, 'month')
      .subtract(1, 'day')
      .format('YYYY-MM-DD');
    scheduleData.value = await getCalendarData(startDate, endDate);
  } catch (e) {
    error.value = e;
  } finally {
    isLoading.value = false;
  }
}

onMounted(() => {
  fetchData();
});

watch(() => [month.value, year.value], fetchData);
</script>
