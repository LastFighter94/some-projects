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
        @click="openMsgPanelState(VidgetMsgPanelStateOptions.oper_news)"
      ></q-btn>
    </template>
    <div class="full-width">
      <q-table
        :rows-per-page-options="[0]"
        :rows="filteredOperNews"
        :columns="columns"
        row-key="id"
        separator="cell"
        hide-pagination
        :loading="isLoading"
        flat
        bordered
        class="app-table sticky-thead oper-news-table"
      >
        <!--                      :rows-per-page-options="[0]"  -->
        <!--                      пагинация - или нет пагинации -->
        <template #header="props">
          <q-tr :props="props">
            <q-th
              v-for="col in props.cols"
              :key="col.name"
              :props="props"
              :class="{ hidden: !operNewsFields.includes(col.name) }"
            >
              <div
                v-if="col.name === 'created_at'"
                @click="showFilterCalendar = true"
              >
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

              <div v-if="col.name === 'is_critical'">
                <q-toggle
                  v-model="filters.isCritical"
                  class="text-secondary"
                  color="accent"
                  size="xs"
                />
                <q-tooltip> Важность </q-tooltip>
              </div>

              <div v-if="col.name === 'source'">
                <q-select
                  v-model="filters.source"
                  :options="[
                    { label: 'Все', value: '' },
                    { label: 'Примавера', value: 'primavera' },
                    { label: 'Серафима', value: 'serafima' },
                    { label: 'Пневматик', value: 'pnevmatic' },
                    { label: '1С: ДО', value: '1sdo' },
                  ]"
                  dense
                  outlined
                  emit-value
                  color="accent"
                  class="q-mx-sm"
                  label="Источник"
                />
              </div>

              <div v-if="col.name === 'title'">
                <UserInput
                  v-model="filters.title"
                  :placeholder="'Найти'"
                  search-input
                  with-icon
                  :style="'background-color: #f1f3f6;'"
                />
              </div>
            </q-th>
          </q-tr>
        </template>

        <template #body="props">
          <q-tr :props="props" class="title-tr">
            <!-- 2 -->
            <q-td></q-td>
            <q-td></q-td>
            <q-td :colspan="columns.length - 2">
              <span class="title-td">{{ props.row.title }}</span>
            </q-td>
          </q-tr>

          <q-tr :props="props">
            <q-td
              v-for="col in props.cols"
              :key="col.name"
              :props="props"
              :class="{ hidden: !operNewsFields.includes(col.name) }"
              class="td"
            >
              <template v-if="col.name === 'is_critical'">
                <q-icon
                  v-if="props.row[col.name]"
                  name="error_outline"
                  class="q-mr-xs"
                  color="tertiary"
                  size="20px"
                />
              </template>

              <template v-if="col.name === 'created_at'">
                {{ dayjs(props.row[col.name]).format('DD.MM.YYYY HH:mm') }}
              </template>

              <template v-if="col.name === 'source'">
                <!-- картинка в зависимости от источника -->
                <a
                  v-if="
                    props.row['source_url'] !== null &&
                    props.row['source_url'] !== undefined
                  "
                  :href="props.row['source_url']"
                  target="_blank"
                >
                  <img
                    class="source-img"
                    :src="
                      getSourceImg(props.row[col.name], props.row['source_url'])
                    "
                    alt=""
                  />
                </a>
                <img
                  v-else
                  class="source-img"
                  :src="
                    getSourceImg(props.row[col.name], props.row['source_url'])
                  "
                  alt=""
                />
              </template>

              <template v-if="col.name === 'title'">
                <span class="content-td">
                  {{ props.row['content'] }}
                </span>

                <div
                  v-if="
                    props.row.assignments_count != 0 &&
                    !(!props.row.message_id && props.row.assignment_id)
                  "
                  @click="displayTrDataById(props.row)"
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
              </template>
            </q-td>
          </q-tr>

          <template v-if="assignmentsArr.length > 0">
            <transition-group
              v-for="assignment in assignmentsArr"
              :key="assignment.id"
              enter-active-class="opacity-transition-fade-enter-active"
              leave-active-class="opacity-transition-fade-leave-active"
              enter-from-class="opacity-transition-fade-enter-from"
              leave-to-class="opacity-transition-fade-leave-to"
            >
              <q-tr v-if="currentRowIdToDisplay === props.row.id">
                <q-td
                  v-for="col in props.cols"
                  :key="col.name"
                  :props="props"
                  :class="{ hidden: !operNewsFields.includes(col.name) }"
                  class="td-assignment"
                >
                  <template v-if="col.name === 'is_critical'">
                    &nbsp;
                  </template>

                  <template v-if="col.name === 'created_at'">
                    <!-- конвертация 1729699200 в 16.10.2024 04:49 с помощью day js - fn -->
                    <!--                    {{ formatTimestamp(+assignment['control_date']) }}-->
                    {{ dayjs(assignment['control_date']).format('DD-MM-YYYY') }}
                  </template>

                  <template v-if="col.name === 'source'">
                    <!-- кликабельная иконка пневматика -->
                    <a
                      v-if="
                        assignment['pneumatic_url'] !== null &&
                        assignment['pneumatic_url'] !== undefined
                      "
                      :href="assignment['pneumatic_url']"
                      target="_blank"
                    >
                      <img
                        class="source-img"
                        src="/image/operNews/pnevmatic.png"
                        alt=""
                      />
                    </a>
                  </template>

                  <template v-if="col.name === 'title'">
                    {{ assignment['content'] }}
                  </template>
                </q-td>
              </q-tr>
            </transition-group>
          </template>
        </template>
      </q-table>
    </div>
  </DashboardBox>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { getColumn } from 'src/common/tablesHelper';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import { useMainStore } from 'stores/mainStore';
import { OperNews } from 'src/api/models';
import { fetchOperNews } from 'src/api/api';
import { fetchAssignments } from 'src/api/pneumatic/api';
import { news } from 'components/dashboards/tabs/models';
import { formatDateString } from 'src/common/formatDate';
import cloneDeep from 'lodash.clonedeep';
import {
  VidgetMsgPanelState,
  VidgetMsgPanelStateOptions,
} from 'components/dashboards/models';
import { Assignment } from 'src/api/pneumatic/models';
import { useRefreshNews } from 'src/modules/dashboard';

dayjs.extend(isBetween);

const operNewsFields = ['source', 'created_at', 'is_critical', 'title'];

const currentRowIdToDisplay = ref(0);
const assignmentsArr = ref<Assignment[]>([]);

const displayTrDataById = async (row: OperNews) => {
  if (currentRowIdToDisplay.value === row.id) {
    currentRowIdToDisplay.value = 0;
    return;
  }

  if (
    currentRowIdToDisplay.value !== row.id &&
    currentRowIdToDisplay.value !== 0
  ) {
    assignmentsArr.value = [];
  }

  currentRowIdToDisplay.value = row.id;

  if (row.message_id) {
    const response = await fetchAssignments({
      message_id: String(row.message_id),
    });

    assignmentsArr.value = response.assignments.map((item) => item.assignment);
  }
};

const props = defineProps<{
  // newsType: string | typeof news.operNews;
  title: string | typeof news.operNews;
}>();

// 'openCreateMsgPanel' -deprecated
const emit = defineEmits(['openCreateMsgPanel', 'emit-event']);

const getSourceImg = (
  source: 'serafima' | 'primavera' | 'pnevmatic' | '1sdo',
  sourceUrl?: string | null,
) => {
  const imgBySourceDict = {
    serafima: '/image/operNews/serafima.png',
    primavera: '/image/operNews/primavera.png',
    pnevmatic: '/image/operNews/pnevmatic.png',
    '1sdo': '/image/operNews/1c.png',
  };
  if (
    sourceUrl !== null &&
    sourceUrl !== undefined &&
    sourceUrl.includes('serafima') &&
    sourceUrl.includes('http')
  ) {
    return imgBySourceDict.pnevmatic;
  }
  return imgBySourceDict[source];
};

// function formatTimestamp(timestamp: number): string {
//   const date = new Date(timestamp * 1000); // Convert to milliseconds
//
//   // Format day, month, year, hour, and minutes
//   const formattedDate = date
//     .toLocaleDateString('en-GB', {
//       day: '2-digit',
//       month: '2-digit',
//       year: 'numeric',
//     })
//     .replace(/\//g, '.');
//   const formattedTime = date.toLocaleTimeString('en-GB', {
//     hour: '2-digit',
//     minute: '2-digit',
//   });
//
//   return `${formattedDate} ${formattedTime}`;
// }

const rangeValue = ref<{ from: string; to: string } | string>({
  from: '',
  to: '',
});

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
const showFilterCalendar = ref(false);

interface FilterProps {
  isCritical: boolean;
  createdAt: { from: string; to: string } | string;
  source: string;
  title: string;
}

const mountFilters = {
  isCritical: false,
  createdAt: 'Фильтр даты',
  source: '',
  title: '',
} as FilterProps;

const filters = ref<FilterProps>(cloneDeep(mountFilters));

function filterNewsByCriticalValue(item: OperNews) {
  if (filters.value.isCritical) {
    return item.is_critical === filters.value.isCritical;
  }
  return true;
}

function filterNewsByData(item: OperNews) {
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

function filterNewsBySource(item: OperNews) {
  if (filters.value.source === '') {
    return true;
  }
  return item.source === filters.value.source;
}

function filterNewsByTitle(item: OperNews) {
  return item.title.toLowerCase().includes(filters.value.title.toLowerCase());
}

// const isNoFilter = () =>
//   filters.value.source === '' &&
//   filters.value.title === '' &&
//   !filters.value.isCritical &&
//   rangeString.value === 'Фильтр даты';

const columns = [
  getColumn('is_critical', {
    label: 'Фильтр важности',
    style: 'width: 40px; min-width: 40px; max-width: 40px;',
  }),
  getColumn('created_at', {
    label: 'Фильтр времени',
    style: 'width: 155px; min-width: 155px; max-width: 155px;',
  }),
  getColumn('id', { label: 'id' }),
  getColumn('title', {
    label: 'Полнотекстовый фильтр содержания темы и сообщения',
  }),
  getColumn('source', {
    label: 'Фильтр системы',
    style:
      'width: 125px; min-width: 125px; max-width: 125px; text-align: center;',
  }),
  getColumn('invest_project_id', { label: 'invest_project_id' }),
  getColumn('content', { label: 'content' }),
  getColumn('source_url', { label: 'source_url' }),
  getColumn('link', { label: 'link' }),
];

const isLoading = ref<boolean>(false);
const error = ref<null | unknown>(null);

const mainStore = useMainStore();
const projectId = computed(() => mainStore.investmentProjectId);

const operNews = ref<Array<OperNews>>([]);

const filteredOperNews = computed<Array<OperNews>>(() =>
  [...operNews.value]
    ?.filter(filterNewsByCriticalValue)
    ?.filter(filterNewsByData)
    ?.filter(filterNewsBySource)
    ?.filter(filterNewsByTitle),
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

    // if (props.newsType === news.operNews) {
    const response = await fetchOperNews(projectId.value);
    operNews.value = (response?.oper_news ?? []).concat(
      response?.tasks_1c_do ?? [],
    );
    // }
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;
  }
}

function openMsgPanelState(value: VidgetMsgPanelState) {
  emit('openCreateMsgPanel', value);
  emit('emit-event', 'openCreateMsgPanel', value);
}

onMounted(async () => {
  await fetchData();
});

watch(projectId, fetchData);

useRefreshNews(fetchData);
</script>

<style lang="scss" scoped>
@import 'src/css/transitions';
.opacity-transition {
  @include opacity-transition(0.5s);
}

.oper-news-table {
  border-radius: 0;
  height: 400px;
  color: $tertiary;

  .title-tr {
    background-color: $stroke !important;
  }

  .title-tr-expanded {
    background-color: $white;
  }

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
    width: 40px;
    min-width: 40px;
    max-width: 40px;
    text-align: center;
  }

  th:nth-child(2) {
    width: 155px;
    min-width: 155px;
    max-width: 155px;
  }

  th:nth-child(4) {
    max-width: 300px;
  }

  th:nth-child(5) {
    width: 125px;
    min-width: 125px;
    max-width: 125px;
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
    word-break: break-all;
    font-weight: bold;
  }

  .content-td {
    display: block;
    white-space: break-spaces;
    word-break: break-all;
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
