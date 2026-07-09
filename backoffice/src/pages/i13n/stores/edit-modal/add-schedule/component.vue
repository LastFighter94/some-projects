<template>
  <modalDialog
    max-width="640px"
    :title="$t('page.i13n-stores.schedule.title')"
    v-model:visible="visibleDialog"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('mode')">
      <formRadio
        :label="$t('page.i13n-stores.schedule.template')"
        v-model:value="scheduleMode"
        :model-value="AddScheduleModes.SELECT"
        :class="b('radio')"
      />

      <formRadio
        :label="$t('page.i13n-stores.schedule.new')"
        v-model:value="scheduleMode"
        :model-value="AddScheduleModes.NEW"
        :class="b('radio')"
      />
    </div>

    <div :class="b('wrapper')">
      <formSelect
        v-if="scheduleMode === AddScheduleModes.SELECT"
        :value="scheduleId"
        :options="items"
        :label="$t('page.i13n-stores.schedule.workTime')"
        @select="onSelect"
      />

      <template v-else>
        <formInput
          v-model:value="name"
          :label="$t('page.i13n-stores.schedule.name')"
          :class="b('input')"
        />

        <div :class="b('description')">
          <uiIcon
            name="information-circle"
          />

          {{ $t('page.i13n-stores.schedule.workTime') }}
        </div>

        <div :class="b('days')">
          <div v-for="(day, key, i) of days" :key="i" :class="b('day')">
            <div :class="b('day-label')">{{ AddScheduleDays[key] }}</div>

            <formInput
              v-model:value="days[key].workFrom"
              right-icon="clock"
              :placeholder="$t('page.i13n-stores.schedule.workStart')"
              mask="##:##"
            />

            <formInput
              v-model:value="days[key].workTo"
              right-icon="clock"
              :placeholder="$t('page.i13n-stores.schedule.workEnd')"
              mask="##:##"
            />
          </div>
        </div>
      </template>
    </div>

    <template #footer>
      <div :class="b('footer')">
        <formButton
          :view="FormButtonViews.tertiary"
          :color="FormButtonColors.black"
          :gaps="FormButtonGaps.medium"
          @click="visibleDialog = false"
        >
          {{ $t('modal.confirm.cancel') }}
        </formButton>
        <formButton
          :gaps="FormButtonGaps.medium"
          :disabled="isDisabled"
          @click="onClickSave"
        >
          {{ $t('modal.confirm.save') }}
        </formButton>
      </div>
    </template>
  </modalDialog>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import { EditModalAddScheduleEvents, AddScheduleModes, AddScheduleDays } from './model';
import { modalDialog } from '@/components/modal/dialog';
import { formRadio } from '@/components/form/radio';
import { useStyle } from '@/utils/style';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import { formButton } from '@/components/form/button';
import { formSelect } from '@/components/form/select';
import { formInput } from '@/components/form/input';
import { uiIcon } from '@/components/ui/icon';
import { FormSelectOption } from '@/components/form/select/model';
import api from '@/api';
import { id } from '@/helpers';

const emit = defineEmits(Object.values(EditModalAddScheduleEvents));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },

  items: {
    type: Array as PropType<FormSelectOption[]>,
    default: () => [],
  },

  scheduleId: {
    type: Number,
    default: undefined,
  },
});

const { b } = useStyle('add-schedule');

const visibleDialog = ref(props.visible);
const scheduleMode = ref(AddScheduleModes.SELECT);

const name = ref('');

const days = ref({
  monday: {
    workFrom: '',
    workTo: '',
  },
  tuesday: {
    workFrom: '',
    workTo: '',
  },
  wednesday: {
    workFrom: '',
    workTo: '',
  },
  thursday: {
    workFrom: '',
    workTo: '',
  },
  friday: {
    workFrom: '',
    workTo: '',
  },
  saturday: {
    workFrom: '',
    workTo: '',
  },
  sunday: {
    workFrom: '',
    workTo: '',
  },
});

const isDisabled = computed(() => {
  if (scheduleMode.value === AddScheduleModes.SELECT) {
    return !props.scheduleId;
  }

  const hasFilledDays = Object.entries(days.value).some(([, value]) => value.workFrom && value.workTo);

  return !name.value.length || !hasFilledDays;
});

function emitVisibleDialog(value: boolean) {
  emit(EditModalAddScheduleEvents.updateVisible, value);
}

function onSelect({ value }: FormSelectOption) {
  emit(EditModalAddScheduleEvents.updateScheduleId, value);
}

async function onClickSave() {
  if (scheduleMode.value === AddScheduleModes.SELECT) {
    visibleDialog.value = false;
  } else {
    visibleDialog.value = false;

    const { data } = await api.locale.schedule.postSchedule({
      name: name.value,
      is24Hour: false,
      scheduleId: Number(id()),
      ...days.value,
    });

    emit(EditModalAddScheduleEvents.updateScheduleId, data.scheduleId);
    emit(EditModalAddScheduleEvents.saved);
  }
}
</script>

<style scoped lang="scss">
.add-schedule {
  &__mode {
    display: flex;
    gap: 40px;
  }

  &__footer {
    display: flex;
    justify-content: flex-end;
    grid-column-gap: 16px;
  }

  &__wrapper {
    margin-top: 24px;
  }

  &__description {
    display: flex;
    gap: 8px;
    color: color('secondary-gray-4');
    margin-top: 24px;
  }

  &__days {
    margin-top: 16px;
  }

  &__day {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 8px;
    align-items: center;
    margin-bottom: 24px;
  }

  &__day-label {
    @include fontSemi16;
  }
}
</style>
