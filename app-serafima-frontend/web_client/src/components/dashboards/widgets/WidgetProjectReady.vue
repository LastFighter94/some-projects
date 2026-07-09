<template>
  <q-dialog v-model:model-value="showModalInfo" persistent>
    <div class="bg-white full-height" style="position: relative">
      <div
        class="flex flex-row justify-between no-wrap project-ready-sticky-top"
      >
        <div>
          <q-tabs
            v-model="currentTabValue"
            class="bg-white text-tertiary"
            active-color="accent"
            indicator-color="accent"
            align="justify"
          >
            <q-tab
              v-for="tabItem in tabOptions"
              :key="tabItem.value"
              :name="tabItem.value"
              :label="tabItem.label"
              no-caps
            />
          </q-tabs>
        </div>

        <q-btn dense flat icon="close" @click="showModalInfo = false" />
      </div>

      <q-tab-panels v-model="currentTabValue" animated>
        <q-tab-panel
          v-for="item in tabOptions"
          :key="item.value"
          :name="item.value"
        >
          <img :src="item.img" alt="" />

          <!--          <br /><br /><br /><br /><br /><br /><br /><br />-->
          <!--          <br /><br /><br /><br /><br /><br /><br /><br />-->
          <!--          для теста sticky tabs-->
        </q-tab-panel>
      </q-tab-panels>
    </div>
  </q-dialog>

  <DashboardBox :title="props.title" style="position: relative">
    <template #afterTitle>
      <div
        class="flex flex-center flex-middle q-mr-sm cursor-pointer"
        style="font-size: 13px"
        @click="showModalInfo = true"
      >
        <q-icon
          name="error_outline"
          class="q-mr-xs"
          color="tertiary"
          size="20px"
        />
        Значения сигналов
      </div>
    </template>
    <div class="full-width">
      <q-table
        :rows-per-page-options="[0]"
        :rows="projectDataFiltered"
        :columns="columns"
        row-key="id"
        separator="cell"
        hide-pagination
        :loading="isLoading"
        flat
        bordered
        class="project-ready-table sticky-thead"
      >
        <template #header="props">
          <q-tr style="border: 0; border-radius: 0">
            <q-th
              class="project-ready-th"
              v-if="projectDataFiltered.length"
            ></q-th>
            <q-th class="project-ready-th" colspan="2">
              <UserInput
                v-model="searchValue"
                :placeholder="'Найти'"
                search-input
                with-icon
                :style="'background-color: #f1f3f6;'"
              />
            </q-th>
          </q-tr>

          <q-tr
            :props="props"
            class="bg-white"
            v-if="projectDataFiltered.length"
          >
            <q-th
              v-for="col in props.cols"
              :key="col.name"
              :props="props"
              :class="{ hidden: !visibleFields.includes(col.name) }"
              style="border: 0"
            >
              {{ col.label }}
            </q-th>
          </q-tr>
        </template>

        <template #body="props">
          <q-tr :props="props" v-if="projectDataFiltered.length">
            <q-td
              v-for="col in props.cols"
              :key="col.name"
              :props="props"
              :class="{ hidden: !visibleFields.includes(col.name) }"
              class="td"
            >
              <template v-if="col.name === 'name'">
                <span style="font-weight: normal">{{
                  props.row[col.name]
                }}</span>
              </template>

              <template v-if="col.name === 'status'">
                <div
                  v-if="
                    projectPlanFactInfo(props.row['operations'], true) !== ''
                  "
                  style="width: 85px; text-align: center"
                >
                  <span class="operation-plan">{{
                    projectPlanFactInfo(props.row['operations'], true)
                  }}</span>
                  |
                  <span class="fact-plan">{{
                    projectPlanFactInfo(props.row['operations'], false)
                  }}</span>
                </div>

                <q-tooltip
                  v-if="props.row['operations'].length"
                  :offset="[0, 0]"
                  anchor="bottom middle"
                  self="top middle"
                  class="custom-tooltip"
                >
                  <div class="q-mb-sm">Выполнение:</div>
                  <div
                    v-for="operation in props.row['operations']"
                    class="flex justify-between"
                    style="width: 300px"
                    :key="operation.name"
                  >
                    <div>
                      {{ operation.name }}
                    </div>

                    <div style="width: 85px; text-align: center">
                      <span class="tooltip-operation-plan">
                        {{ operation?.plan }}
                      </span>
                      |
                      <span class="tooltip-fact-plan">
                        {{ operation?.fact }}
                      </span>
                    </div>
                  </div>
                </q-tooltip>
              </template>

              <template v-if="col.name === 'traffic'">
                <div style="display: flex; gap: 5px">
                  <div
                    v-for="(circle, index) in props.row[
                      'geologic_traffic_light'
                    ]"
                    :key="index"
                    :style="`display: flex; align-items:center; justify-content: center; width: 20px; height: 20px; border-radius: 50%; background-color: ${circleStatuses[circle.status]}; position: relative;`"
                  >
                    <div
                      v-if="circle.status === 'Жёлтый с крестиком'"
                      style="font-size: 20px"
                      v-text="'&#10005;'"
                    />
                    <q-tooltip
                      :offset="[0, 0]"
                      anchor="bottom middle"
                      self="top middle"
                      class="custom-tooltip"
                    >
                      {{ getTranscriptInfo(circle.type) }}
                    </q-tooltip>
                  </div>
                </div>
              </template>
            </q-td>
          </q-tr>
        </template>
      </q-table>
    </div>
  </DashboardBox>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { fetchWellPadsStatus } from 'src/api/api';
import { useMainStore } from 'stores/mainStore';
import { WellPadsStatus, circleStatuses, Operations } from 'src/api/models';
import { getColumn } from 'src/common/tablesHelper';

const props = defineProps<{
  title: string;

  // Не используются, чтобы погасить warnings
  item?: unknown;
  content?: {
    component: string;
  };
}>();

// Не используются, чтобы погасить warnings
defineEmits(['emit-event']);

const showModalInfo = ref<boolean>(false);
const currentTabValue = ref<string>('1');

type Tab = {
  value: string;
  label: string;
  img: string;
};

const tabOptions = ref<Tab[]>([
  {
    value: '1',
    label: 'По геологическим данным (нефть)',
    img: '/image/svetoforImages/1.jpg',
  },
  {
    value: '2',
    label: 'По геологическим данным (газ)',
    img: '/image/svetoforImages/2.jpg',
  },
  {
    value: '3',
    label: 'Мероприятия в соответствии со значениями',
    img: '/image/svetoforImages/s3.jpg',
  },
]);

const mainStore = useMainStore();
const projectId = computed(() => mainStore.investmentProjectId);

const visibleFields = ['name', 'status', 'traffic'];

const isLoading = ref<boolean>(false);
const error = ref<null | unknown>(null);
const searchValue = ref<string>('');

const projectData = ref<Array<WellPadsStatus>>([]);
const projectDataFiltered = ref<Array<WellPadsStatus>>([]);

const columns = [
  getColumn('name', { label: 'Наименование' }),
  getColumn('status', { label: 'Выполнение' }),
  getColumn('traffic', { label: 'Светофор' }),
  getColumn('project_code', { label: 'project_code' }),
  getColumn('mvz_code', { label: 'mvz_code' }),
  getColumn('tree_gant_id', { label: 'tree_gant_id' }),
  getColumn('operations', { label: 'operations' }),
  getColumn('geologic_traffic_light', { label: 'Светофор' }),
];

const getTranscriptInfo = (type: string) => {
  const transcriptInfo: Record<string, string> = {
    КП: 'Кустовая площадка',
    'НСК/ГСК': 'НСК/ГСК - нефтесборный/газосборный коллектор',
    ВВД: 'водовод высокого давления',
    ГВД: 'газовод высокого давления',
  };

  return transcriptInfo[type];
};

async function fetchData() {
  try {
    isLoading.value = true;

    const response = await fetchWellPadsStatus(projectId.value, '2024 СД');
    // const response = await fetchWellPadsStatus(projectId.value, '2024 ТМ-06');
    projectData.value = response.data;
    projectDataFiltered.value = [...response.data];
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;
  }
}

const projectPlanFactInfo = (operations: Operations[], plan: boolean) => {
  const info = operations.find(
    (i) => i.name === 'Обустройство кустовой площадки',
  );

  if (!info) return '';

  if (plan) return `${Math.round(info?.plan)}%`;
  return `${Math.round(info?.plan)}%`;
};

onMounted(async () => {
  await fetchData();
});

watch(projectId, fetchData);

watch(searchValue, (val) => {
  projectDataFiltered.value = projectData.value.filter((i) =>
    i.name.toLowerCase().includes(val.toLowerCase()),
  );
});
</script>

<style lang="scss">
.project-ready-table {
  border-radius: 0;

  tbody tr {
    background-color: $border;
  }

  thead tr th {
    font-size: 13px;
    font-weight: 600;
    color: $primary;
  }

  .q-table thead,
  .q-table tr,
  .q-table th,
  .q-table td {
    border: 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  }

  .q-table thead tr,
  .q-table tbody td {
    height: auto;
  }

  .q-table th {
    border-bottom: 0;
  }
}

.project-ready-th {
  background-color: $border;
  border: 0;
}

.tooltip-operation-plan,
.tooltip-fact-plan,
.operation-plan,
.fact-plan {
  display: inline-block;
  width: 40%;
}

.operation-plan,
.fact-plan {
  color: $secondary;
}

.tooltip-operation-plan,
.tooltip-fact-plan {
  color: $white;
}

.operation-plan {
  text-align: right;
}

.fact-plan {
  text-align: left;
}

.custom-tooltip {
  background-color: #333333; /* Dark background */
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1); /* Soft shadow */
  border: 1px solid #e0e0e0; /* Light border */
  padding: 10px;
  border-radius: 6px;
  color: $white;
}

@media (min-width: 600px) {
  .q-dialog__inner--minimized > div {
    min-width: 1000px;
  }
}

.project-ready-sticky-top {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: #fff;
}
</style>

<style scoped>
.sticky-thead {
  height: 400px;
}

.sticky-thead thead tr:last-child th {
  top: 54px;
}
</style>
