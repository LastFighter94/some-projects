<template>
  <div class="row q-flex-sm-column q-flex-md-row">
    <template v-if="!error">
      <div class="calendar-wrapper q-pa-md">
        <div class="calendar">
          <div
            class="flex row no-wrap align-center items-center q-pb-md data-filters"
          >
            <div
              v-for="item in sourceTypesInfo"
              :key="item.title"
              style="
                padding: 5px;
                border: 1px solid rgba(220, 226, 232, 1);
                border-radius: 15px;
                gap: 5px;
              "
              class="cursor-pointer flex row items-center"
              @click="addSourceTypeFilter(item.key)"
            >
              <div
                :style="`background-color: ${item.color};`"
                class="calendar-circle"
              ></div>
              <span
                style="font-size: 11px"
                :style="
                  filters.sourcesFilterArr.includes(item.key) &&
                  `font-weight: bold;`
                "
              >
                {{ item.title.toUpperCase() }}
              </span>
            </div>
          </div>
          <!-- Calendar block -->
          <div class="calendar__calendar-grid">
            <div
              v-for="(day, index) in daysOfWeek"
              :key="`header-${index}`"
              class="bg-white text-center q-pa-md"
              style="
                border: 1px solid #ced6df;
                line-height: 32px;
                font-size: 24px;
              "
            >
              {{ day }}
            </div>

            <div
              v-for="(day, index) in daysInMonthFiltered"
              :key="`day-${index}-${day.date}`"
              class="column align-center q-pa-xs q-border q-border-light cursor-pointer calendar__calendar-day no-wrap"
              @click="(e) => selectDay(day, e)"
            >
              <!--              :class="{-->
              <!--                'calendar__current-day': isCurrentDay(day.date),-->
              <!--                'calendar__selected-day': isSelectedDay(day.date),-->
              <!--              }"-->
              <div
                v-if="!day.isPreviousMonthDay && !day.isNextMonthDay"
                class="calendar__calendar-day-number"
              >
                <span
                  :class="
                    isSelectedDay(day.date) &&
                    'calendar__calendar-day-number__selected'
                  "
                  >{{ day.dayNumber }}</span
                >
                <!--                flex items-center justify-center-->
              </div>

              <div
                class="column align-center items-start q-mr-sm"
                style="width: 100%"
              >
                <CalendarDayCellData
                  :day="day"
                  :showMoreNumber="showMoreNumber"
                  :expanded="!!day.isShowAll"
                />

                <div
                  v-if="!day.isShowAll && moreThanNumberEventsByDay(day)"
                  style="gap: 5px; color: #33ae8b; margin-top: 3px"
                  @click="expandOrUnExpend(day, true)"
                  id="expandIcon"
                >
                  <SvgExpand />

                  просмотр
                </div>

                <q-btn
                  v-if="day.isShowAll && moreThanNumberEventsByDay(day)"
                  :label="unExpend"
                  class="calendar__show-less-button"
                  flat
                  @click="expandOrUnExpend(day, false)"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>

  <ErrorData v-if="error" :error="error" />

  <CalendarSideBarDayContent
    :is-modal-open="isOpenContentBar"
    :selected-info="selectedInfo"
    :selectedDay="selectedDay"
    @close="isOpenContentBar = false"
  />

  <CalendarSideBarFilters
    v-if="!isLoading"
    :is-modal-open="isOpenFiltersBar"
    :currentFilters="filters"
    :days="daysInMonth"
    :resetFiltersWatcherNum="resetFiltersWatcherNum"
    @close="isOpenFiltersBar = false"
    @changeFilters="filters = $event"
    @changeFiltersCount="filtersCount = $event"
  />

  <!-- HEADER -->
  <TeleportTarget to="#page-header">
    <HeaderWithBack title="Календарь" :haveBack="false">
      <template #filters>
        <span class="filter-btn row items-center justify-between q-mr-sm">
          Сегодня
        </span>

        <CalendarHeader
          :month-and-year-value-computed-string="
            monthAndYearValueComputedString
          "
          :month-and-year-value="monthAndYearValue"
          @goToMonth="goToMonth"
          @changeMonthAndYearVal="(e) => (monthAndYearValue = e)"
        />
      </template>
      <template #actions>
        <!--        {{ currentMonth }}-->

        <!--        {{ currentDate }}-->

        <ser-select
          v-model="currentMonth"
          dense
          emit-value
          map-options
          style="min-width: 100px; margin-right: 10px"
          :options="monthOptions"
        />

        <div style="display: flex; align-items: center; gap: 10px">
          <RefreshfiltersBtn
            v-if="filtersCount !== 0"
            @click="resetCalendarFilters"
            with-icon
          />
          <span
            class="filter-btn row items-center justify-between"
            @click="isOpenFiltersBar = true"
          >
            <SvgPageInfo />
            Фильтры
            <span
              v-if="filtersCount > 0"
              class="filters-count row items-center justify-center"
              >{{ filtersCount }}</span
            >
          </span>
        </div>
      </template>
    </HeaderWithBack>
  </TeleportTarget>
</template>

<script lang="ts" setup>
import { ref, computed, watch, onMounted } from 'vue';
import { deepClone } from 'src/common/deepClone';
import dayjs from 'dayjs';
import isToday from 'dayjs/plugin/isToday';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import 'dayjs/locale/ru';
import { useStore } from 'src/stores/useStore';
import {
  SelectedInfo,
  monthOptions,
  daysOfWeek,
  FilterCalendarProps,
  sourceTypesInfo,
  planColor,
  planBg,
  completedColor,
  completedColorBg,
  lateColor,
  lateBg,
  uncompleted,
  uncompletedBg,
  CalendarDay,
} from 'components/calendar/models';
import { getCalendarData } from 'src/api/calendar/api';
import {
  CalendarData,
  CamundaCalendarFactData,
  CamundaCalendarPlanData,
  colorStatusValues,
  DfCalendarFactData,
  DfCalendarPlanData,
  ResponsibleUserCalendarData,
} from 'src/api/calendar/models';

const { loadingStore } = useStore();

const isOpenFiltersBar = ref<boolean>(false);
const isOpenContentBar = ref<boolean>(false);
const filtersCount = ref(0);

// Не хватает проверки на то какие данные приходят с сервера, пока добавил в тройных путях один.два?.три

dayjs.extend(customParseFormat);
dayjs.extend(isSameOrBefore);
dayjs.locale('ru');
dayjs.extend(isToday);

const resetFiltersWatcherNum = ref<number>(0);

const filters = ref<FilterCalendarProps>({
  fioFilterArr: [],
  sourcesFilterArr: [],
  descriptionsArr: [],
});

const currentDate = ref(dayjs());
const showMoreNumber = 5;

const currentMonthLabel = computed(() => currentDate.value.format('MMMM YYYY'));
const currentMonthToFetch = computed(() => currentDate.value.month() + 1);
const currentMonth = ref<number>(currentDate.value.month());
const currentYear = computed(() => currentDate.value.year());
const monthAndYearValue = ref(dayjs().format('YYYY/MM/DD'));

const daysInMonth = ref<CalendarDay[]>([]);

const unExpend = 'Свернуть';

interface HasResponsibleUsers {
  responsible_users: ResponsibleUserCalendarData[] | null;
}
//
interface HasPlanResponsibleUsers {
  plan_responsible_users: ResponsibleUserCalendarData[] | null;
}

function filterByResponsibleKey<T>(
  dataArray: T[],
  key: keyof T & (keyof HasResponsibleUsers | keyof HasPlanResponsibleUsers),
) {
  return dataArray?.filter((item) => {
    const users = item[key];

    if (Array.isArray(users) && filters.value.fioFilterArr.length > 0) {
      return users.some((user) =>
        filters.value.fioFilterArr.includes(user.name),
      );
    }
    // если ответственный пользователь не указан, то возвращаем данные при условии если фильтра нет
    return filters.value.fioFilterArr.length === 0;
  });
}

// FILTERS!!!
const daysInMonthFiltered = computed<Array<CalendarDay>>(
  () =>
    [...daysInMonth.value].map((i) => {
      const dayClone: CalendarDay = deepClone(i);
      // фильтра по описаниям и ответственным фамилиям
      if (
        filters.value.fioFilterArr.length > 0 ||
        filters.value.descriptionsArr.length > 0
      ) {
        // план ДФ
        dayClone.df_plan_catalogs = filterByResponsibleKey(
          i.df_plan_catalogs,
          'responsible_users',
        )?.filter((item) => {
          if (item.description && filters.value.descriptionsArr.length > 0) {
            return filters.value.descriptionsArr.includes(item.description);
          }
          return filters.value.descriptionsArr.length === 0;
        });

        // ДФ факт
        dayClone.df_catalogs = filterByResponsibleKey(
          i.df_catalogs,
          'responsible_users',
        )?.filter((item) => {
          if (item.name && filters.value.descriptionsArr.length > 0) {
            return filters.value.descriptionsArr.includes(item.name);
          }
          return filters.value.descriptionsArr.length === 0;
        });

        // Камунда план
        dayClone.plan_reports = filterByResponsibleKey(
          i.plan_reports,
          'responsible_users',
        )?.filter((item) => {
          if (item.description && filters.value.descriptionsArr.length) {
            return filters.value.descriptionsArr.includes(item.description);
          }
          return filters.value.descriptionsArr.length === 0;
        });

        // Камунда факт
        dayClone.camunda_reports = filterByResponsibleKey(
          i.camunda_reports,
          'plan_responsible_users',
        )?.filter((item) => {
          if (
            item?.plan_document?.description &&
            filters.value.descriptionsArr.length > 0
          ) {
            return filters.value.descriptionsArr.includes(
              item?.plan_document?.description,
            );
          }
          return filters.value.descriptionsArr.length === 0;
        });
      }

      // потому что иначе затипизирует в строчку
      dayClone.date = dayjs(dayClone.date);

      if (filters.value.sourcesFilterArr.length > 0) {
        dayClone.camunda_reports = dayClone.camunda_reports.filter((z) =>
          filters.value.sourcesFilterArr.includes(z.color_status),
        );

        dayClone.df_catalogs = dayClone.df_catalogs.filter((z) =>
          filters.value.sourcesFilterArr.includes(z.color_status),
        );

        dayClone.plan_reports = dayClone.plan_reports.filter((z) =>
          filters.value.sourcesFilterArr.includes(z.color_status),
        );

        dayClone.df_plan_catalogs = dayClone.df_plan_catalogs.filter((z) =>
          filters.value.sourcesFilterArr.includes(z.color_status),
        );
      }

      return dayClone;
    }),
  // [...daysInMonth.value],
);

const selectedDay = ref<CalendarDay | null>(null);
const selectedInfo = ref<SelectedInfo>({
  date: currentDate.value.date(),
  currentMonthLabel: currentMonthLabel.value,
  df_catalogs: [],
  df_plan_catalogs: [],
  camunda_reports: [],
  plan_reports: [],
});

const error = ref<null | unknown>(null);
const isLoading = ref<boolean>(true);

const monthAndYearValueComputedString = computed(() => {
  const date = dayjs(monthAndYearValue.value);

  const year = date.year();
  const month = date.month();

  const monthLabel = monthOptions.find((i) => i.value === month)?.label;

  return `${monthLabel} ${year} `;
});

function moreThanNumberEventsByDay(day: CalendarDay) {
  return (
    (day.df_catalogs?.filter((i) => i.name !== null).length ?? 0) +
      (day.df_plan_catalogs?.length ?? 0) +
      (day.camunda_reports?.length ?? 0) +
      (day.plan_reports?.length ?? 0) >
    showMoreNumber
  );
}

function getDayNum(
  date: dayjs.Dayjs | string | number | Date | null | undefined,
) {
  return dayjs(date).date();
}

const dataCalendar = ref<CalendarData[]>([]);

const computeDaysInMonthAndFillEventsByDay = (
  date: dayjs.Dayjs,
): CalendarDay[] => {
  const start = date.startOf('month');
  const end = date.endOf('month');

  const days: CalendarDay[] = [];

  // Calculate the day of the week for the first day of the month (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
  const startDayOfWeek = start.day();

  // если стартовый день это воскресенье
  const daysToAdd = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;

  for (let i = 0; i < daysToAdd; i++) {
    days.push({
      date: start.subtract(daysToAdd - i, 'day'),
      isShowAll: false,
      isPreviousMonthDay: true,
      df_catalogs: [],
      df_plan_catalogs: [],
      camunda_reports: [],
      plan_reports: [],
    });
  }

  // после того как поменяли current date с 2024-12-02 на 02.12.2024 потребовалась функция ниже
  function formatDate(inputDate: string) {
    const [day, month, year] = inputDate.split('.');
    return `${year}-${month}-${day}`;
  }

  // Add all days in the current month
  for (let d = start; d.isSameOrBefore(end); d = d.add(1, 'day')) {
    const dayData = dataCalendar.value.find(
      (valD: {
        current_date: string | number | dayjs.Dayjs | Date | null | undefined;
      }) => {
        const neededDate = valD.current_date as string;
        return dayjs(
          neededDate.includes('.') ? formatDate(neededDate) : neededDate,
        ).isSame(d, 'day');
      },
    );

    const dfCatalogsNewDay = dayData?.df_catalogs;
    const dfPlanCatalogsNewDay = dayData?.df_plan_catalogs;

    const camundaReportsNewDay = dayData?.camunda_reports;
    const planReportsNewDay = dayData?.plan_reports;

    days.push({
      date: d,
      isShowAll: false,
      dayNumber: getDayNum(d),
      df_catalogs: dfCatalogsNewDay ?? [],
      df_plan_catalogs: dfPlanCatalogsNewDay ?? [],
      camunda_reports: camundaReportsNewDay ?? [],
      plan_reports: planReportsNewDay ?? [],
    });
  }

  // Add next month's days to complete the last week if necessary
  const endDayOfWeek = end.day();

  for (let i = 0; i <= 6 - endDayOfWeek; i++) {
    days.push({
      date: end.add(i, 'day'),
      isShowAll: false,
      isNextMonthDay: true,
      df_catalogs: [],
      df_plan_catalogs: [],
      camunda_reports: [],
      plan_reports: [],
    });
  }

  return days;
};

// const isCurrentDay = (day: dayjs.Dayjs): boolean => day.isToday();

const isSelectedDay = (day: dayjs.Dayjs): boolean =>
  selectedDay.value ? selectedDay.value.date.isSame(day, 'day') : false;

const selectDay = (day: CalendarDay, e: MouseEvent) => {
  const target = e.target as HTMLElement;

  if (target.id !== 'expandIcon' && target.innerText !== unExpend) {
    isOpenContentBar.value = true;
  }

  selectedDay.value = day;
  selectedInfo.value.date = day.date.date();
  selectedInfo.value.currentMonthLabel = deepClone(currentMonthLabel.value);

  selectedInfo.value.df_catalogs = deepClone(day.df_catalogs ?? []);
  selectedInfo.value.df_plan_catalogs = deepClone(day.df_plan_catalogs ?? []);
  selectedInfo.value.camunda_reports = deepClone(day.camunda_reports ?? []);
  selectedInfo.value.plan_reports = deepClone(day.plan_reports ?? []);
};

// const selectCurrentDay = () => {
//   const todayDay = daysInMonth.value.find((day) => day.date.isToday());
//
//   if (todayDay) {
//     selectDay(todayDay);
//   }
// };

const updateCalendar = () => {
  daysInMonth.value = computeDaysInMonthAndFillEventsByDay(currentDate.value);
};

const resetCalendar = (
  newValue: string | number | dayjs.Dayjs | Date | null | undefined,
) => {
  const date = dayjs(newValue);

  const year = date.year();
  const month = date.month();

  currentDate.value = dayjs().year(year).month(month).startOf('month');
  selectedDay.value = null;
};

const goToMonth = (month: 'prev' | 'next') => {
  const prevMonth = JSON.parse(JSON.stringify(currentDate.value.month()));
  const prevYear = JSON.parse(JSON.stringify(currentDate.value.year()));

  if (month === 'prev') {
    currentDate.value = currentDate.value.subtract(1, 'month').startOf('month');
  }

  if (month === 'next') {
    currentDate.value = currentDate.value.add(1, 'month').startOf('month');
  }

  selectedDay.value = null;

  let year = prevYear;

  if (currentDate.value.month() === 0 && prevMonth === 11) {
    year += 1;
  } else if (currentDate.value.month() === 11 && prevMonth === 0) {
    year -= 1;
  }

  currentMonth.value = currentDate.value.month();

  currentDate.value = dayjs().month(currentDate.value.month()).startOf('month');
  monthAndYearValue.value = dayjs()
    .month(currentDate.value.month())
    .year(year)
    .startOf('month')
    .format('YYYY/MM/DD');
};

async function fetchData() {
  try {
    loadingStore.startLoading();

    const lastMonthDay = new Date(
      +currentYear.value,
      +currentMonthToFetch.value,
      0,
    ).getDate();
    const startDate = `${String(currentYear.value)}-${String(currentMonthToFetch.value).padStart(2, '0')}-01`;
    const endDate = `${String(currentYear.value)}-${String(currentMonthToFetch.value).padStart(2, '0')}-${lastMonthDay}`;

    dataCalendar.value = await getCalendarData(startDate, endDate);
    const { userStore } = useStore();
    const userEmail = userStore.user?.email;
    const calendarAssignmentsRead: boolean =
      userStore.permissionsArray.includes('calendar_assignments_read');

    // explain: new logic (461 task)
    // 1 - инициализация переменных - массивы плановых и фактических дат + массив совпадающих для этих массивов id
    // 2, 3 - наполнение переменных выше данными
    // 4 - объяснение внутри функции

    // new logic 1
    let dfCatalogsFactArr: DfCalendarFactData[] = [];
    let dfCatalogsPlanArr: DfCalendarPlanData[] = [];
    let camundaCatalogsFactArr: CamundaCalendarFactData[] = [];
    let camundaCatalogsPlanArr: CamundaCalendarPlanData[] = [];
    const excludedDfIds: number[] = [];
    const excludedCamundaIds: number[] = [];

    dataCalendar.value.forEach((dayData) => {
      dayData.df_catalogs = dayData.df_catalogs
        .filter((x) => x.color_status !== 'unknown')
        .filter((i) => i.name !== null);

      dayData.df_plan_catalogs = dayData.df_plan_catalogs
        .filter((x) => x.color_status !== 'unknown')
        .filter(
          (i) =>
            !dayData.df_catalogs.some((factI) => factI.plan_data_id === i.id),
        );

      dayData.camunda_reports = dayData.camunda_reports.filter(
        (x) => x.color_status !== 'unknown',
      );

      dayData.plan_reports = dayData.plan_reports
        .filter((x) => x.color_status !== 'unknown')
        .filter(
          (i) =>
            !dayData.camunda_reports.some(
              (factI) => factI?.plan_document?.id === i.id,
            ),
        )
        .filter((i) => {
          if (
            currentDate.value.month() > 3 &&
            currentDate.value.year() >= 2025
          ) {
            return !dayData.camunda_reports.some(
              (factI) => factI.document_id === i.id,
            );
          }
          return true;
        });

      dayData.df_catalogs.forEach((i) => {
        i.dayData = dayData.current_date;
      });
      dayData.df_plan_catalogs.forEach((i) => {
        i.dayData = dayData.current_date;
      });
      dayData.camunda_reports.forEach((i) => {
        i.dayData = dayData.current_date;
      });
      dayData.plan_reports.forEach((i) => {
        i.dayData = dayData.current_date;
      });

      // new logic 2
      dfCatalogsFactArr = dfCatalogsFactArr.concat(dayData.df_catalogs);
      dfCatalogsPlanArr = dfCatalogsPlanArr.concat(dayData.df_plan_catalogs);
      camundaCatalogsFactArr = camundaCatalogsFactArr.concat(
        dayData.camunda_reports,
      );
      camundaCatalogsPlanArr = camundaCatalogsPlanArr.concat(
        dayData.plan_reports,
      );
      //
    });

    // new logic 3
    dfCatalogsFactArr.forEach((iF) => {
      dfCatalogsPlanArr.forEach((iP) => {
        if (iF?.plan_data_id === iP.id) {
          excludedDfIds.push(iP.id);
        }
      });
    });

    camundaCatalogsFactArr.forEach((iF) => {
      camundaCatalogsPlanArr.forEach((iP) => {
        if (iF?.plan_document?.id === iP.id) {
          excludedCamundaIds.push(iP.id);
        }
      });
    });

    // new logic 4
    dataCalendar.value.forEach((dayData) => {
      // 1 - df
      const planDfArr: DfCalendarPlanData[] | undefined =
        dfCatalogsPlanArr.filter((i) => {
          if (i.id) return excludedDfIds.includes(i.id);
          return false;
        });

      const factDfArr: DfCalendarFactData[] | undefined =
        dfCatalogsFactArr.filter((i) => {
          if (i?.plan_data_id) return excludedDfIds.includes(i?.plan_data_id);
          return false;
        });

      const filterDfCatalogs: number[] = [];
      // массив id фактических данных, которые надо отфильтровать

      // пробегаемся по planDfArr, factDfArr - и смотрим

      // !!! factDfArr - если дата фактическая больше чем плановая, добавляем id в массив для фильтра dayData.df_catalogs
      // factDfArr - если дата фактическая меньше чем плановая, все хорошо, оставляем как есть

      factDfArr.forEach((i) => {
        const factDate = i.dayData;
        const planDate = dfCatalogsPlanArr.find(
          (dfPlanItem) => dfPlanItem.id === i.plan_data_id,
        )?.dayData;

        if (planDate) {
          if (dayjs(factDate).isAfter(dayjs(planDate))) {
            if (i.plan_data_id) {
              filterDfCatalogs.push(i.plan_data_id);
            }
          }
        }
      });

      // !!! planDfArr - если дата меньше чем фактическая, находим фактические данные и добавляем их к dayData.df_catalogs
      // planDfArr - если дата больше чем фактическая, все хорошо, оставляем как есть

      planDfArr.forEach((i) => {
        const planDate = i.dayData;
        const factDate = dfCatalogsFactArr.find(
          (dfFactItem) => dfFactItem?.plan_data_id === i.id,
        )?.dayData;

        if (factDate) {
          if (dayjs(planDate).isBefore(dayjs(factDate))) {
            const concatFactDfArr = dfCatalogsFactArr.filter((factItem) => {
              if (factItem.plan_data_id) {
                return factItem.plan_data_id === i.id;
              }
              return false;
            });

            dayData.df_catalogs = dayData.df_catalogs.concat(concatFactDfArr);
          }
        }
      });

      // dayData.df_plan_catalogs фильтр в любом случае - план чистим совпадающий
      dayData.df_plan_catalogs = dayData.df_plan_catalogs.filter(
        (i) => !excludedDfIds.includes(i.id),
      );

      // фильтруем dayData.df_catalogs
      dayData.df_catalogs = dayData.df_catalogs.filter((i) => {
        if (i?.plan_data_id) {
          return !filterDfCatalogs.includes(i?.plan_data_id);
        }
        return true;
      });

      // 2 - camunda
      const planCamundaArr: CamundaCalendarPlanData[] | undefined =
        camundaCatalogsPlanArr.filter((i) => {
          if (i.id) return excludedCamundaIds.includes(i.id);
          return false;
        });

      const factCamundaArr: CamundaCalendarFactData[] | undefined =
        camundaCatalogsFactArr.filter((i) =>
          excludedCamundaIds.includes(i?.plan_document?.id ?? 0),
        );

      const filterCamundaCatalogs: number[] = [];
      // массив id фактических данных, которые надо отфильтровать

      // пробегаемся по planCamundaArr, factCamundaArr - и смотрим

      // !!! factCamundaArr - если дата фактическая больше чем плановая, добавляем id в массив для фильтра dayData.camunda_reports
      // factCamundaArr - если дата фактическая меньше чем плановая, все хорошо, оставляем как есть

      factCamundaArr.forEach((i) => {
        const factDate = i.dayData;
        const planDate = camundaCatalogsPlanArr.find(
          (camundaPlanItem) => camundaPlanItem.id === i?.plan_document?.id,
        )?.dayData;

        if (planDate) {
          if (dayjs(factDate).isAfter(dayjs(planDate))) {
            if (i?.plan_document?.id) {
              filterCamundaCatalogs.push(i?.plan_document?.id);
            }
          }
        }
      });

      // !!! planCamundaArr - если дата меньше чем фактическая, находим фактические данные и добавляем их к dayData.camunda_reports
      // planCamundaArr - если дата больше чем фактическая, все хорошо, оставляем как есть

      planCamundaArr.forEach((i) => {
        const planDate = i.dayData;
        const factDate = camundaCatalogsFactArr.find(
          (dfFactItem) => dfFactItem?.plan_document?.id === i.id,
        )?.dayData;

        if (factDate) {
          if (dayjs(planDate).isBefore(dayjs(planDate))) {
            const concatFactCamundaArr = camundaCatalogsFactArr.filter(
              (factItem) => {
                if (factItem?.plan_document?.id) {
                  return factItem?.plan_document?.id === i.id;
                }
                return false;
              },
            );

            dayData.camunda_reports =
              dayData.camunda_reports.concat(concatFactCamundaArr);
          }
        }
      });

      // dayData.plan_reports фильтр в любом случае - план чистим совпадающий
      dayData.plan_reports = dayData.plan_reports.filter(
        (i) => !excludedCamundaIds.includes(i.id),
      );

      // фильтруем dayData.camunda_reports
      dayData.camunda_reports = dayData.camunda_reports.filter((i) => {
        if (i?.document_id) {
          return !filterCamundaCatalogs.includes(i?.document_id);
        }
        return true;
      });
    });
    // //

    // если пользователь не может читать все задачи -
    // то фильтруем еще по совпадению между его email и email ответственного пользователя в календаре
    if (!calendarAssignmentsRead) {
      dataCalendar.value.forEach((dayData) => {
        dayData.df_catalogs = dayData.df_catalogs.filter((x) =>
          x.responsible_users?.some((i) => i.name === userEmail),
        );

        dayData.df_plan_catalogs = dayData.df_plan_catalogs.filter((x) =>
          x.responsible_users?.some((i) => i.name === userEmail),
        );

        dayData.camunda_reports = dayData.camunda_reports.filter((x) =>
          x.plan_responsible_users?.some((i) => i.name === userEmail),
        );

        dayData.plan_reports = dayData.plan_reports.filter((x) =>
          x.responsible_users?.some((i) => i.name === userEmail),
        );
      });
    }
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    loadingStore.stopLoading();
  }
}

async function init() {
  await fetchData();

  try {
    updateCalendar(); // Ensure calendar is updated after loading events
    // selectCurrentDay(); // Select current day's events by default
  } catch (errorParse) {
    error.value = errorParse;
  }

  isLoading.value = false;
}

onMounted(init);

watch(monthAndYearValue, async (newValue) => {
  resetCalendar(newValue);
  await fetchData();
  updateCalendar();

  currentMonth.value = dayjs(monthAndYearValue.value, 'YYYY/MM/DD').month();
});

const expandOrUnExpend = (day: CalendarDay, isShowAll: boolean) => {
  const notComputedDay = daysInMonth.value.find(
    (i) => i.dayNumber === day.dayNumber,
  );
  if (notComputedDay) notComputedDay.isShowAll = isShowAll;
};

const resetCalendarFilters = () => {
  filters.value = {
    fioFilterArr: [],
    sourcesFilterArr: [],
    descriptionsArr: [],
  };
  filtersCount.value = 0;
  resetFiltersWatcherNum.value++;
};

const addSourceTypeFilter = (
  sourceTypeName: (typeof colorStatusValues)[keyof typeof colorStatusValues],
) => {
  if (!filters.value.sourcesFilterArr.includes(sourceTypeName)) {
    filters.value.sourcesFilterArr.push(sourceTypeName);
  } else {
    filters.value.sourcesFilterArr = filters.value.sourcesFilterArr.filter(
      (i) => i !== sourceTypeName,
    );
  }
};

watch(
  () => currentMonth,
  (newVal) => {
    currentDate.value = currentDate.value.month(newVal.value).startOf('month');

    monthAndYearValue.value = dayjs()
      .month(currentDate.value.month())
      .year(currentDate.value.year())
      .startOf('month')
      .format('YYYY/MM/DD');
  },
  { deep: true },
);
</script>

<style lang="scss">
.calendar-wrapper {
  display: flex;
  width: 100%;
  gap: 20px;
  background: $ternary;

  @media (max-width: 1023px) {
    flex-direction: column;
  }
}

.calendar {
  display: grid;
  background: $white;
  grid-template-rows: auto 1fr;
  //max-width: 800px;
  //min-width: 800px;
  width: 100%;
  //height: 800px;
  overflow: auto;

  &__calendar-day-number {
    font-size: 12px;
    height: 30px;

    &__selected {
      display: flex;
      width: 25px;
      height: 25px;
      background: v-bind(completedColor);
      color: $white;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      margin-bottom: 4px;
    }
  }

  &__calendar-header {
    background-color: $white;
  }

  &__calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
  }

  &__calendar-day {
    border: 1px solid #ced6df;

    //border-top: 1px solid #ced6df;
    //border-left: 1px solid #ced6df;
    //border-right: none;
    //border-bottom: none;

    //min-height: 80px;
    cursor: pointer;
    transition: background-color 0.3s ease;
    min-height: 160px;
    //max-width: 400px;
  }

  //.calendar__calendar-day:nth-child(7n) {
  //  border-right: 1px solid #ced6df;
  //}

  //.calendar__calendar-day:nth-child(n + 27) {
  //  border-bottom: 1px solid #ced6df;
  //}

  &__calendar-day:hover {
    background-color: $border;
  }

  &__current-day {
    color: $dark;
    border-color: $warning;
  }

  //&__selected-day {
  //  border-color: $secondary;
  //}

  &__data:not(:first-child) {
    margin-top: 4px;
  }

  &__data {
    //border-radius: 3px;
    margin-left: 4px;
    font-size: 0.8em;
    width: 100%;
    //width: 200px;
    text-align: center;
  }

  &__event {
    border: 1px solid $positive;
  }

  &_late {
    border-left: 4px solid v-bind(lateColor) !important;
    background: v-bind(lateBg);
  }

  &_plan {
    border-left: 4px solid v-bind(planColor) !important;
    background: v-bind(planBg);
  }

  &_completed {
    border-left: 4px solid v-bind(completedColor) !important;
    background: v-bind(completedColorBg);
  }

  &_uncompleted {
    border-left: 4px solid v-bind(uncompleted) !important;
    background: v-bind(uncompletedBg);
  }

  &__plan-date {
    background-color: rgba(0, 0, 0, 20%);
    color: $primary;
    border: 1px solid $dark;
  }

  &__show-less-button {
    font-size: 0.8em;
    margin-top: 5px;
    color: #33ae8b;
  }

  &__event-details {
    max-width: 800px;
  }
}

.download-excel-text:hover {
  text-decoration: underline;
  cursor: pointer;
}

.data-filters {
  background: $ternary;
  gap: 5px;
}
</style>

<style>
.calendar-main-date {
  .q-date__view {
    min-height: auto;
  }

  .q-date__calendar-weekdays,
  .q-date__calendar-days-container {
    display: none;
  }
}

.calendar-circle {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 10px;
  width: 10px;
  border-radius: 50%;
}
</style>
