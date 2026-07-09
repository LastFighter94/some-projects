<template>
  <div
    v-if="datesArr.length"
    class="flex justify-end item-full-width full-width cursor-pointer"
  >
    <UserInput
      v-model="searchValue"
      :placeholder="'Найти'"
      search-input
      with-icon
      :style="'background-color: #f1f3f6; color: #6C869E;'"
    />

    <q-select
      v-model="currentMonthYear"
      :options="monthYearLabels"
      dense
      outlined
      emit-value
      color="accent"
      class="q-mx-sm"
      label="Дата"
    />

    <q-btn
      :label="!showAllTimelines ? 'Развернуть все' : 'Свернуть все'"
      color="accent"
      @click="
        () => {
          showAllTimelines = !showAllTimelines;
          activeDate = '';
        }
      "
    />
  </div>
  <div
    v-if="datesArr.length"
    class="q-mt-md item-full-width full-width custom-scroll"
    ref="timelineDragContainer"
    style="
      overflow: auto;
      cursor: grabbing;
      padding-bottom: 50px;
      scroll-behavior: smooth;
    "
  >
    <!-- пробегаемся циклом по датам -->
    <div class="up-timeline-part">
      <div
        class="up-t-div"
        v-for="(item, index) in datesArr"
        :key="index"
        :class="(activeDate === item || showAllTimelines) && 'expanded'"
      >
        <!-- todo up-t-div и down-t-div дублируются по логике - вынести в отдельный компонент -->
        <template v-if="!isEvenIndex(index)">
          <template v-for="(data, ind) in timeStampDataArr[item]" :key="ind">
            <div class="white-line-separator" v-if="ind !== 0"></div>
            <div class="timeline-data-div">
              <template v-if="activeDate === item || showAllTimelines">
                <span class="timeline-date">{{
                  data.shortValue.slice(0, dateStrLength)
                }}</span>
                {{ data.value.slice(dateStrLength) }}
              </template>
              <template v-if="activeDate !== item && !showAllTimelines"
                ><span class="timeline-date">{{
                  data.shortValue.slice(0, dateStrLength)
                }}</span>
                {{
                  truncateString(data.shortValue, shortStrLength).slice(
                    dateStrLength,
                  )
                }}
                <q-tooltip
                  anchor="top start"
                  self="center left"
                  class="bg-tooltip text-white custom-tooltip-timeline"
                  style="font-size: 13px"
                >
                  {{ data.value }}
                </q-tooltip>
              </template>
            </div>
          </template>
        </template>

        <template v-else>
          {{ item }}
        </template>
      </div>
    </div>
    <div class="center-timeline-part">
      <div
        class="center-t-div"
        v-for="(item, index) in datesArr"
        :key="index"
        :class="(activeDate === item || showAllTimelines) && 'expanded'"
        @click="toggleActiveItem(item)"
      >
        <div
          class="circle-timeline"
          :class="{
            'active-circle': activeDate === item,
            'founded-circle': includesSearchValue(item),
          }"
        ></div>
      </div>
    </div>
    <div class="down-timeline-part">
      <div
        class="down-t-div"
        v-for="(item, index) in datesArr"
        :key="index"
        :class="(activeDate === item || showAllTimelines) && 'expanded'"
      >
        <template v-if="isEvenIndex(index)">
          <template v-for="(data, ind) in timeStampDataArr[item]" :key="ind">
            <div class="white-line-separator" v-if="ind !== 0"></div>
            <div class="timeline-data-div">
              <template v-if="activeDate === item || showAllTimelines">
                <span class="timeline-date">{{
                  data.shortValue.slice(0, dateStrLength)
                }}</span>
                {{ data.value.slice(dateStrLength) }}
              </template>
              <template v-if="activeDate !== item && !showAllTimelines"
                ><span class="timeline-date">{{
                  data.shortValue.slice(0, dateStrLength)
                }}</span>
                {{
                  truncateString(data.shortValue, shortStrLength).slice(
                    dateStrLength,
                  )
                }}
                <q-tooltip
                  anchor="top start"
                  self="center left"
                  class="bg-tooltip text-white custom-tooltip-timeline"
                  style="font-size: 13px"
                >
                  {{ data.value }}
                </q-tooltip>
              </template>
            </div>
          </template>
        </template>

        <template v-else>
          {{ item }}
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  ref,
  onMounted,
  onBeforeUnmount,
  watch,
  nextTick,
} from 'vue';
import { fetchApiTimeline } from 'src/api/api';
import { useMainStore } from 'stores/mainStore';
import { Timeline } from 'src/api/models';
import dayjs from 'dayjs';

// Не используются, чтобы погасить warnings
defineEmits(['openCreateMsgPanel', 'open', 'emit-event']);

defineProps<{
  title?: string;

  // Не используются, чтобы погасить warnings
  item?: unknown;
  content?: {
    component: string;
  };
}>();

const currentMonthYear = ref<string>('');
currentMonthYear.value = dayjs().format('YYYY-MM');

type TimeStampData = {
  value: string;
  shortValue: string;
};

const monthYearLabels = ref<{ label: string; value: string }[]>([]);

const mainStore = useMainStore();
const projectId = computed(() => mainStore.investmentProjectId);
const monitoring = computed(
  () => (mainStore.filters.monitoring ?? []) as string[],
);
//
//
const timelineDragContainer = ref<HTMLElement | null>(null);
const timelineWidthExpanded = ref<string>('600px');
const timelineWidth = ref<string>('300px');
const showAllTimelines = ref<boolean>(false);
const activeDate = ref<string>('');
const isLoading = ref<boolean>(false);
const datesArr = ref<Array<string>>([]);
const error = ref<null | unknown>(null);
const isDown = ref(false);
const searchValue = ref('');
const dateStrLength = ref(10);
const shortStrLength = ref(50);

let timeStampDataArr: Record<string, TimeStampData[]> = {};
let scrollLeft = 0;
let startX = 0;

const isEvenIndex = (index: number) => {
  if (index === 0) return false;
  return (index + 1) % 2 === 0;
};

function truncateString(str: string, maxLength: number): string {
  if (str.length <= maxLength) {
    return str;
  }
  return `${str.slice(0, maxLength - 3)}...`;
}

function transformTimelines(data: Timeline[]) {
  timeStampDataArr = {};
  data.forEach((entry: Timeline) => {
    const { date } = entry;
    const value = entry.value_long;
    const shortValue = entry.value_short;

    if (!timeStampDataArr[date]) {
      timeStampDataArr[date] = [];
    }

    timeStampDataArr[date].push({
      value,
      shortValue,
    });
  });
}

// из строчки 2024-05 получаем сумму цифр 2024 * 100 и 05
function getNumberFromYearSlashMonthArr(yearSlashMonthArr: string): number {
  return (
    +yearSlashMonthArr.split('-')[0] * 100 + +yearSlashMonthArr.split('-')[1]
  );
}

function includesSearchValue(item: string) {
  if (searchValue.value === '') return false;
  return timeStampDataArr[item].some((i) =>
    i.value.toLowerCase().includes(searchValue.value.toLowerCase()),
  );
}

function toggleActiveItem(item: string) {
  // if (showAllTimelines.value === true) {
  //   return;
  // }

  if (activeDate.value === item) {
    activeDate.value = '';
  } else {
    activeDate.value = item;
  }
}

async function moveTimeline(date: string) {
  activeDate.value = date;

  let xToLeftIndex = 0;

  const currentMonthYearNumber: number = getNumberFromYearSlashMonthArr(date);

  // если в timeline нет текущего года и месяца - просто находим предыдущий индекс
  if (!Object.values(datesArr.value).includes(date)) {
    Object.values(datesArr.value).forEach((i, index) => {
      if (getNumberFromYearSlashMonthArr(i) < currentMonthYearNumber) {
        xToLeftIndex = index;

        // делаем activeItem месяц ближайший с левого края
        activeDate.value = i;
      }
    });
  } else {
    // если в timeline есть текущий год и месяц - просто находим совпадение индекса
    Object.values(datesArr.value).forEach((i, index) => {
      if (date === i) {
        xToLeftIndex = index;
      }
    });
  }

  await nextTick();
  if (timelineDragContainer.value) {
    // умножаем найденный индекс на заданную минимальную ширину
    timelineDragContainer.value.scrollLeft =
      xToLeftIndex * +timelineWidth.value.split('px')[0];
  }
}

async function fetchData() {
  if (!monitoring.value[0]) {
    return;
  }

  try {
    showAllTimelines.value = false;
    activeDate.value = '';
    isLoading.value = true;

    monthYearLabels.value = [];
    currentMonthYear.value = dayjs().format('YYYY-MM');

    // группировка по датам
    const request = await fetchApiTimeline({
      projectId: projectId.value,
      monitoring: monitoring.value[0],
    });

    transformTimelines(request.timelines);

    // группировка по месяцам
    const newTimeStampArr: Record<string, TimeStampData[]> = {};

    Object.keys(timeStampDataArr).forEach((i) => {
      const newDateKey = i.split('-').splice(0, 2).join('-');
      newTimeStampArr[newDateKey] = [];
    });

    Object.keys(timeStampDataArr).forEach((i) => {
      Object.keys(newTimeStampArr).forEach((x) => {
        if (i.includes(x)) {
          timeStampDataArr[i].forEach((item) => {
            item.value = `${i.split('-').reverse().join('.')} ${item.value}`;
            item.shortValue = `${i.split('-').reverse().join('.')} ${item.shortValue}`;
            newTimeStampArr[x].push(item);
          });
        }
      });
    });

    timeStampDataArr = newTimeStampArr;

    // берем ключи из дат - делаем из них массив
    datesArr.value = Object.keys(timeStampDataArr);

    // делаем значения для select
    datesArr.value.forEach((i) => {
      monthYearLabels.value.push({
        label: i,
        value: i,
      });
    });

    // if (datesArr.value.length < 5) {
    //   timelineWidthExpanded.value = '1000px';
    //   timelineWidth.value = '600px';
    // } else {
    //   timelineWidthExpanded.value = '600px';
    //   timelineWidth.value = '300px';
    // }
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;

    await moveTimeline(currentMonthYear.value);
  }
}

// Drag logic
const start = (e: MouseEvent | TouchEvent) => {
  if (!timelineDragContainer.value) return;

  isDown.value = true;
  timelineDragContainer.value.classList.add('active');

  if (e instanceof MouseEvent) {
    startX = e.pageX - timelineDragContainer.value.offsetLeft;
  } else if (e instanceof TouchEvent) {
    startX = e.touches[0].pageX - timelineDragContainer.value.offsetLeft;
  }

  scrollLeft = timelineDragContainer.value.scrollLeft;
  e.preventDefault();
};

const move = (e: MouseEvent | TouchEvent) => {
  if (!isDown.value || !timelineDragContainer.value) return;

  e.preventDefault();

  let x = 0;
  if (e instanceof MouseEvent) {
    x = e.pageX - timelineDragContainer.value.offsetLeft;
  } else if (e instanceof TouchEvent) {
    x = e.touches[0].pageX - timelineDragContainer.value.offsetLeft;
  }

  const dist = x - startX;
  timelineDragContainer.value.scrollLeft = scrollLeft - dist;
};

const end = () => {
  if (!timelineDragContainer.value) return;

  isDown.value = false;
  timelineDragContainer.value.classList.remove('active');
};

onMounted(async () => {
  await fetchData();

  if (timelineDragContainer.value) {
    timelineDragContainer.value.addEventListener('mousedown', start);
    timelineDragContainer.value.addEventListener('touchstart', start);
    timelineDragContainer.value.addEventListener('mousemove', move);
    timelineDragContainer.value.addEventListener('touchmove', move);
    timelineDragContainer.value.addEventListener('mouseleave', end);
    timelineDragContainer.value.addEventListener('mouseup', end);
    timelineDragContainer.value.addEventListener('touchend', end);
  }
});

// чтобы браузер не плакал удаляем eventListeners перед окончанием цикла компонента
onBeforeUnmount(() => {
  if (timelineDragContainer.value) {
    timelineDragContainer.value.removeEventListener('mousedown', start);
    timelineDragContainer.value.removeEventListener('touchstart', start);
    timelineDragContainer.value.removeEventListener('mousemove', move);
    timelineDragContainer.value.removeEventListener('touchmove', move);
    timelineDragContainer.value.removeEventListener('mouseleave', end);
    timelineDragContainer.value.removeEventListener('mouseup', end);
    timelineDragContainer.value.removeEventListener('touchend', end);
  }
});

watch(currentMonthYear, () => {
  moveTimeline(currentMonthYear.value);
});

watch(projectId, fetchData);
watch(monitoring, fetchData);
</script>

<style lang="scss">
.up-timeline-part,
.down-timeline-part,
.center-timeline-part {
  display: flex;
}

.up-t-div {
  display: flex;
  transition: all 200ms ease-in;
  justify-content: end;
  flex-direction: column;
  padding-bottom: 10px;
  padding-right: 10px;
}

.center-t-div {
  display: flex;
  transition: all 200ms ease-in;
  background-color: $tertiary;
}

.down-t-div {
  display: flex;
  transition: all 200ms ease-in;
  justify-content: start;
  flex-direction: column;
  padding-top: 10px;
  padding-right: 10px;
}

.up-t-div,
.center-t-div,
.down-t-div {
  min-width: v-bind(timelineWidth);
  width: v-bind(timelineWidth);
}

.expanded {
  min-width: v-bind(timelineWidthExpanded);
  width: v-bind(timelineWidthExpanded);
}

.timeline-data-div {
  border-left: 5px solid $accent;
  border-bottom: 4px solid $accent;
  display: block;
  padding-left: 5px;
  margin-left: 10px;
  background-color: $border;
}

.circle-timeline {
  display: flex;
  justify-content: start;
  border-top: 2px solid $tertiary;
  position: relative;
  transition: all 200ms ease-in;
  cursor: default;
}

.circle-timeline:before {
  content: '';
  width: 25px;
  height: 25px;
  background-color: $tertiary;
  border-radius: 25px;
  border: 2px solid $stroke;
  position: absolute;
  top: -15px;
  transition: all 200ms ease-in;
  left: 0;
}

.active-circle:before {
  background-color: red;
}

.founded-circle:before {
  background-color: green;
}

.custom-tooltip-timeline {
  width: 400px;
}

.custom-scroll::-webkit-scrollbar {
  background-color: $white;
}

.white-line-separator {
  height: 2px;
  border-left: 5px solid $accent;
  display: block;
  padding-left: 5px;
  margin-left: 10px;
  background-color: $white;
  margin-bottom: 2px;
}

.timeline-date {
  font-weight: 500;
}
</style>
