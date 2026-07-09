<template>
  <DashboardBox :title="props.title" style="position: relative">
    <template #afterTitle>
      <q-btn
        dense
        flat
        no-caps
        icon="add"
        color="accent"
        label="добавить новость"
        @click="openMsgPanelState(VidgetMsgPanelStateOptions.milestoneNews)"
      ></q-btn>
    </template>
    <div class="full-width">
      <q-table
        :rows-per-page-options="[0]"
        :rows="filteredMilestoneNews"
        :loading="isLoading"
        row-key="id"
        separator="cell"
        hide-pagination
        flat
        bordered
        class="app-table sticky-thead milestone-news-table"
      >
        <template #header="props">
          <q-tr :props="props">
            <q-th>
              <div @click="showFilterCalendar = true">
                <q-input
                  :model-value="rangeString"
                  dense
                  outlined
                  readonly
                  color="accent"
                >
                  <template v-slot:append>
                    <q-icon name="event" class="cursor-pointer"> </q-icon>
                  </template>
                </q-input>

                <div class="row items-center justify-between">
                  <q-popup-proxy
                    v-model="showFilterCalendar"
                    transition-show="scale"
                    transition-hide="scale"
                    no-refocus
                  >
                    <q-date
                      v-model="rangeValue"
                      range
                      minimal
                      color="secondary"
                      style="font-size: 10px"
                    >
                      <div class="row items-center justify-end">
                        <q-btn
                          label="Закрыть"
                          color="primary"
                          flat
                          @click="showFilterCalendar = false"
                        />

                        <q-btn
                          label="Сбросить фильтр"
                          color="primary"
                          flat
                          @click="resetCreatedAtFilter"
                        />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </div>
              </div>
            </q-th>
            <q-th colspan="2">
              <UserInput
                v-model="filters.name"
                :placeholder="'Найти'"
                search-input
                with-icon
                :style="'background-color: #f1f3f6;'"
              />
            </q-th>
          </q-tr>
        </template>

        <template #body="props">
          <q-tr :props="props" class="title-tr">
            <q-td />
            <q-td colspan="2">
              <span class="title-td">{{ props.row.name }}</span>
            </q-td>
          </q-tr>

          <q-tr :props="props">
            <q-td class="td">
              {{ dayjs(props.row.created_at).format('DD.MM.YYYY HH:mm') }}
            </q-td>
            <q-td colspan="2" class="td">
              {{ props.row['reason'] }}

              <div
                v-if="props.row.assignments_count > 0 && props.row.message_id"
                @click="() => displayTrDataById(props.row)"
                class="row items-center cursor-pointer justify-end"
              >
                <q-icon
                  name="error_outline"
                  class="q-mr-xs"
                  color="tertiary"
                  size="20px"
                />
                <span class="q-mr-xs">Поручения</span>
                <CountBadge
                  :count="props.row.assignments_count"
                  color="negative"
                />
              </div>
            </q-td>
          </q-tr>

          <template
            v-if="
              currentRowIdToDisplay === props.row.id &&
              rowAssignments.length > 0
            "
          >
            <q-tr v-for="assignment in rowAssignments" :key="assignment.id">
              <q-td class="td-assignment">
                {{ dayjs(assignment.control_date).format('DD.MM.YYYY HH:mm') }}
              </q-td>
              <q-td class="td-assignment">
                {{ assignment.content }}
              </q-td>
              <q-td class="td-assignment text-right">
                <a
                  v-if="assignment.pneumatic_url"
                  :href="assignment.pneumatic_url"
                  target="_blank"
                >
                  <img
                    class="source-img"
                    src="/image/operNews/pnevmatic.png"
                    alt=""
                  />
                </a>
              </q-td>
            </q-tr>
          </template>
        </template>
      </q-table>
    </div>
  </DashboardBox>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import { useMainStore } from 'stores/mainStore';
import { MilestoneNews } from 'src/api/models';
import { Assignment } from 'src/api/pneumatic/models';
import { fetchMilestoneNews } from 'src/api/api';
import { fetchAssignments } from 'src/api/pneumatic/api';
import { news } from 'components/dashboards/tabs/models';
import { formatDateString } from 'src/common/formatDate';
import cloneDeep from 'lodash.clonedeep';
import {
  VidgetMsgPanelState,
  VidgetMsgPanelStateOptions,
} from 'components/dashboards/models';
import { useRefreshNews } from 'src/modules/dashboard';

interface FilterProps {
  createdAt: { from: string; to: string } | string;
  name: string;
}

// 'openCreateMsgPanel' - deprecated
const emit = defineEmits(['openCreateMsgPanel', 'emit-event']);

dayjs.extend(isBetween);

const mountFilters = {
  createdAt: 'Фильтр даты',
  name: '',
} as FilterProps;

const props = defineProps<{
  title: string | typeof news.milestoneNews;
}>();

const mainStore = useMainStore();

const showFilterCalendar = ref(false);
const filters = ref<FilterProps>(cloneDeep(mountFilters));
const isLoading = ref<boolean>(false);
const error = ref<null | unknown>(null);
const milestoneNews = ref<Array<MilestoneNews>>([]);
const rangeValue = ref<{ from: string; to: string } | string>({
  from: '',
  to: '',
});
const currentRowIdToDisplay = ref<number>(0);
const rowAssignments = ref<Assignment[]>([]);

const projectId = computed(() => mainStore.investmentProjectId);

const rangeString = computed(() => {
  if (typeof rangeValue.value !== 'string') {
    if (rangeValue.value?.from && rangeValue.value?.to) {
      const from = formatDateString(rangeValue.value.from);
      const to = formatDateString(rangeValue.value.to);

      return from ? `${from} - ${to}` : '';
    }
  }

  if (typeof rangeValue.value === 'string') {
    return rangeValue.value.replaceAll('/', '.');
  }

  return 'Фильтр даты';
});

function openMsgPanelState(value: VidgetMsgPanelState) {
  emit('openCreateMsgPanel', value);
  emit('emit-event', 'openCreateMsgPanel', value);
}

function filterNewsByData(item: MilestoneNews) {
  let fromDate: string | number | dayjs.Dayjs | Date | null | undefined;
  let toDate: string | number | dayjs.Dayjs | Date | null | undefined;

  if (typeof rangeValue.value === 'string') {
    fromDate = dayjs(rangeValue.value, 'YYYY/MM/DD');
    toDate = null;
  } else {
    fromDate = dayjs(rangeValue.value.from, 'YYYY/MM/DD');
    toDate = dayjs(rangeValue.value.to, 'YYYY/MM/DD');
  }

  const itemDate = dayjs(item.created_at);

  if (toDate) {
    return itemDate.isBetween(fromDate, toDate, 'day', '[]');
  }

  return itemDate.isSame(fromDate, 'day');
}

function filterNewsByName(item: MilestoneNews) {
  return item.name.toLowerCase().includes(filters.value.name.toLowerCase());
}

const filteredMilestoneNews = computed<Array<MilestoneNews>>(() =>
  [...milestoneNews.value]?.filter(filterNewsByData)?.filter(filterNewsByName),
);

const resetCreatedAtFilter = () => {
  rangeValue.value = {
    from: '',
    to: '',
  };
};

async function fetchData() {
  try {
    isLoading.value = true;

    const response = await fetchMilestoneNews(projectId.value);

    milestoneNews.value = response?.milestone_news ?? [];
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;
  }
}

const displayTrDataById = async (row: MilestoneNews) => {
  if (currentRowIdToDisplay.value === row.id) {
    currentRowIdToDisplay.value = 0;
    return;
  }

  if (
    currentRowIdToDisplay.value !== row.id &&
    currentRowIdToDisplay.value !== 0
  ) {
    rowAssignments.value = [];
  }

  currentRowIdToDisplay.value = row.id;

  if (row.message_id) {
    const response = await fetchAssignments({
      message_id: String(row.message_id),
    });

    rowAssignments.value = response.assignments.map((item) => item.assignment);
  }
};

onMounted(async () => {
  await fetchData();
});

watch(projectId, fetchData);

useRefreshNews(fetchData);
</script>

<style lang="scss" scoped>
.milestone-news-table {
  border-radius: 0;
  height: 400px;
  color: $tertiary;

  tbody tr:nth-child(odd) {
    background-color: $white;
  }

  th {
    border: 0;
    white-space: normal;
    padding: 0 5px;
    color: $tertiary;
  }

  th:first-child {
    width: 155px;
    min-width: 155px;
    max-width: 155px;
    text-align: center;
  }

  .q-td:first-child {
    text-align: center;
  }

  .q-td {
    border: 0;
    padding: 0 5px;
    height: 10px;
    font-weight: normal;
  }

  .title-tr {
    background-color: $stroke !important;
  }

  .td {
    height: 70px;
    white-space: normal;
  }

  .td-assignment {
    height: 20px;
    padding-left: 40px;
    white-space: normal;
    border-top: 1px solid $stroke;
  }

  .title-td {
    display: block;
    white-space: break-spaces;
    font-weight: bold;
  }

  .q-field--readonly.q-field--float .q-field__native,
  .q-field--readonly.q-field--float .q-field__input {
    font-size: 12px;
  }
}

.source-img {
  width: 50px;
  height: 50px;
}
</style>
