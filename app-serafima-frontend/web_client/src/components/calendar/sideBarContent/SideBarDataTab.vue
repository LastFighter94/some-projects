<template>
  <div
    class="calendar-data"
    :class="'calendar-data__' + props.colorStatus"
    @click="$emit('toggleShowData', calendarItem.id)"
  >
    <div
      class="sidebar-doc-data"
      :class="'sidebar-doc-data__' + props.colorStatus"
    >
      <div class="flex justify-between items-center">
        <span style="max-width: 240px" class="q-mb-sm"
          ><slot name="name"></slot
        ></span>

        <SvgArrowDown
          :class="calendarItem.isShowData && 'rotate-180-deg'"
          style="transition: all 0.3s ease-in"
        />
      </div>

      <div v-if="calendarItem.isShowData" style="word-break: break-all">
        <p><slot name="document"></slot></p>
        <p><slot name="deadLineData"></slot></p>
        <p><slot name="uploadData"></slot></p>
        <p><slot name="responsibleFio"></slot></p>
        <p v-if="calendarFileDownload"><slot name="downloadLink"></slot></p>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useStore } from 'stores/useStore';
import { Item } from 'components/calendar/helpers/typeChecker';
import {
  planColor,
  planBg,
  completedColor,
  completedColorBg,
  lateColor,
  lateBg,
  uncompleted,
  uncompletedBg,
} from 'components/calendar/models';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface CalendarData<T> {
  isShowData?: boolean;
}

type CalendarItem = Item & CalendarData<Item>;

const props = defineProps<{
  calendarItem: CalendarItem;
  colorStatus: string;
}>();

const { userStore } = useStore();
const calendarFileDownload: boolean = userStore.permissionsArray.includes(
  'calendar_file_download',
);
</script>

<style lang="scss" scoped>
.calendar-data {
  margin-top: 5px;
  padding: 10px 0;
  border-radius: 10px;

  &__fuckup {
    background-color: v-bind(lateBg);
  }

  &__plan {
    background-color: v-bind(planBg) !important;
  }

  &__completed {
    background-color: v-bind(completedColorBg) !important;
  }

  &__not_completed {
    background-color: v-bind(uncompletedBg) !important;
  }
}

.sidebar-doc-data {
  opacity: 90%;
  padding: 10px;
  border-left: 4px solid;
  cursor: pointer;

  &__fuckup {
    border-color: v-bind(lateColor);
  }

  &__plan {
    border-color: v-bind(planColor);
  }

  &__completed {
    border-color: v-bind(completedColor);
  }

  &__not_completed {
    border-color: v-bind(uncompleted);
  }
}
</style>
