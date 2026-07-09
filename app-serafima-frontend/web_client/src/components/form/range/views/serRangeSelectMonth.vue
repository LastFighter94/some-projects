<template>
  <div class="flex flex-center">
    <div class="month-wrapper">
      <div
        v-for="(month, idx) in monthName"
        :key="month"
        :class="['month-box', { 'month-box-intro': introMonth.includes(idx) }]"
      >
        <div
          :class="[
            'month',
            { 'first-month': idx === firstMonth },
            { 'last-month': idx === lastMonth },
            { 'intro-month': introMonth.includes(idx) },
          ]"
          @click="select(idx)"
        >
          {{ month }}
        </div>
      </div>
    </div>
    <div
      v-if="firstMonth != null && lastMonth === null"
      class="q-ma-sm flex flex-center"
    >
      <q-chip
        label="полгода"
        color="tertiary"
        outline
        clickable
        size="13px"
        @click="addToDate(6, 'month')"
      />
      <q-chip
        label="год"
        color="tertiary"
        outline
        clickable
        size="13px"
        @click="addToDate(1, 'year')"
      />
      <q-chip
        label="2 года"
        color="tertiary"
        outline
        clickable
        size="13px"
        @click="addToDate(2, 'year')"
      />
      <q-chip
        label="5 лет"
        color="tertiary"
        outline
        clickable
        size="13px"
        @click="addToDate(5, 'year')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs';
import { computed } from 'vue';

const emit = defineEmits(['update:modelValue']);

const props = defineProps<{
  year: number;
  modelValue: [string | null, string | null];
}>();

const monthName = [
  'янв',
  'фев',
  'мар',
  'апр',
  'май',
  'июн',
  'июл',
  'авг',
  'сен',
  'окт',
  'ноя',
  'дек',
] as const;

function checkMonthAndYear(dateString: string | null) {
  if (!dateString) {
    return null;
  }

  dayjs(dateString);
  const month = dayjs(dateString).month();
  const year = dayjs(dateString).year();

  if (year !== props.year) {
    return null;
  }
  return month;
}

const firstMonth = computed(() => checkMonthAndYear(props.modelValue[0]));

const lastMonth = computed(() => checkMonthAndYear(props.modelValue[1]));

const introMonth = computed(() => {
  const first = dayjs(props.modelValue[0]);
  const last = dayjs(props.modelValue[1]);

  const result: number[] = [];

  monthName.forEach((month, idx) => {
    const date = dayjs(`${props.year}-${idx + 1}-01`);
    if (date.isAfter(first) && date.endOf('month').isBefore(last)) {
      result.push(idx);
    }
  });

  return result;
});

function select(monthIndex: number) {
  const date = dayjs(`${props.year}-${monthIndex + 1}-01`);
  const range = [...props.modelValue];

  if (range[0] && range[1]) {
    range[0] = null;
    range[1] = null;
  }

  if (!range[0]) {
    range[0] = date.format('YYYY-MM-DD');
    range[1] = null;
  } else if (!range[1]) {
    range[1] = date.endOf('month').format('YYYY-MM-DD');
  } else {
    range[0] = date.format('YYYY-MM-DD');
    range[1] = null;
  }
  if (range[0] && range[1] && range[0] > range[1]) {
    const tmp = [...range];
    range[0] = dayjs(tmp[1]).startOf('month').format('YYYY-MM-DD');
    range[1] = dayjs(tmp[0]).endOf('month').format('YYYY-MM-DD');
  }

  emit('update:modelValue', range);
}

function addToDate(count: number, type: 'month' | 'year') {
  const range = [...props.modelValue];
  const begin = dayjs(range[0]);

  if (begin && begin.isValid()) {
    const end = dayjs(begin).add(count, type);
    range[0] = begin.format('YYYY-MM-DD');
    range[1] = end.format('YYYY-MM-DD');

    emit('update:modelValue', range);
  }
}
</script>

<style scoped lang="scss">
.month-wrapper {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 250px;
}
.month-box {
  padding: 4px;
  position: relative;

  .month-line {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: red;
    z-index: 1;
  }
}

.month {
  position: relative;
  z-index: 2;
  cursor: pointer;
  user-select: none;
  color: $secondary;
  font-weight: 500;
  font-size: 16px;

  width: 70px;
  background-color: rgba($tertiary, 0.05);

  padding: 6px 12px;
  border-radius: 2px;

  text-align: center;

  &:hover {
    color: $white;
    background-color: $secondary;
  }
}

.first-month {
  color: $white;
  background-color: rgba($accent, 0.75);
  border-top-left-radius: 8px;
  border-bottom-left-radius: 8px;
}

.last-month {
  color: $white;
  background-color: rgba($accent, 0.75);
  border-top-right-radius: 8px;
  border-bottom-right-radius: 8px;
}

.intro-month {
  color: $white;
  background-color: rgba($accent, 0.25);
}
</style>
