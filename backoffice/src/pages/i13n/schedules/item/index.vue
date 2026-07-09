<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    @save="onSave"
    @cancel="cancelClicked"
    without-background
  >
    <div
      :class="b('columns', {
        'two-rows': true,
      })">
      <div :class="b('column')">
        <formInput
          v-model:value="form.scheduleId"
          :class="b('input')"
          :label="$t('page.i13n-schedules-item.id')"
          :placeholder="$t('page.i13n-schedules-item.idPlaceholder')"
          disabled
        />

        <formInput
          v-model:value="form.name"
          :class="b('input')"
          :error-message="errorMessages['name']"
          :rules="rules.name"
          :label="$t('page.i13n-schedules-item.name')"
          @blur="validationTouch('name')"
        />

      </div>
      <div :class="b('column')">
        <formSwitcher
          :label="$t('page.i13n-schedules-item.activity')"
          v-model:value="form.activity"
        />
      </div>
    </div>

    <div :class="b('columns')">
      <div :class="b('description')">
        <uiIcon name="information-circle" />

        {{ $t('page.i13n-schedules-item.description') }}
      </div>

      <formCheckbox
        v-model:value="form.is24Hour"
        :label="$t('page.i13n-schedules-item.alwaysAroundTheClock')"
        :class="b('always-around-the-clock')"
        @update:value="onUpdateAlwaysAroundTheClock"
      />

      <div :class="b('schedules')">
        <div v-for="(day, key, i) in Days" :key="i" :class="b('schedule-item')">
          <div :class="b('schedule-item-title')">{{ day }}</div>

          <div :class="b('schedule-item-time')">
            <formSelect
              v-model:value="form[key].workFrom"
              :options="workOptions"
              :placeholder="$t('page.i13n-schedules-item.timeStart')"
              :disabled="form.is24Hour || form[key].is24Hour"
              :error-message="customErrorMessages[key]?.workFrom"
              :class="b('time-select')"
            />

            <formSelect
              v-model:value="form[key].workTo"
              :options="workOptions"
              :placeholder="$t('page.i13n-schedules-item.timeEnd')"
              :disabled="form.is24Hour || form[key].is24Hour"
              :error-message="customErrorMessages[key]?.workTo"
              :class="b('time-select')"
            />
          </div>

          <formCheckbox
            v-model:value="form[key].is24Hour"
            :disabled="form.is24Hour"
            :label="$t('page.i13n-schedules-item.aroundTheClock')"
            :class="b('schedule-item-checkbox')"
            @update:value="onUpdateAroundTheClockItem(key)"
          />
        </div>
      </div>
    </div>

    <div :class="b('columns')">
      <div :class="b('title')">{{ $t('page.i13n-schedules-item.warehouses') }}</div>

      <addWarehousesForm
        :values="warehouses"
        @update:values="onUpdateWarehouses"
      />
    </div>
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { uiIcon } from '@/components/ui/icon';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { formCheckbox } from '@/components/form/checkbox';
import { formSwitcher } from '@/components/form/switcher';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';
import { Days, getWorkTimeOptions } from '@/helpers/date';
import { addWarehousesForm } from '@/pages/i13n/shared/add-warehouses-form';

const { b } = useStyle('schedule-item');

const toastStore = useStatusToastStore();

const route = useRoute();
const router = useRouter();

const warehouses = ref<string[]>([]);

const form = ref({
  scheduleId: '',
  name: '',
  activity: true,
  is24Hour: false,
  ...getInitWorkDays(),
});

const isLoading = ref(false);

const rules = {
  name: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const customErrorMessages = ref<any>({});

const workOptions = ref(getWorkTimeOptions());

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

function cancelClicked() {
  router.back();
}

function touchCustomErrors() {
  customErrorMessages.value = {};

  customErrorMessages.value = Object.keys(Days).reduce((acc, item) => {
    // @ts-ignore
    if (form.value[item].workFrom && !form.value[item].workTo) {
      acc[item] = {
        workFrom: translate('page.i13n-schedules-item.errorMessageStartWork'),
      };
      // @ts-ignore
    } else if (!form.value[item].workFrom && form.value[item].workTo) {
      acc[item] = {
        workTo: translate('page.i13n-schedules-item.errorMessageEndWork'),
      };
    }

    return acc;
  }, {} as Record<string, Record<string, string>>);

  return !Object.keys(customErrorMessages.value).length;
}

function getInitWorkDays() {
  return {
    monday: {
      workFrom: '',
      workTo: '',
      is24Hour: false,
    },
    tuesday: {
      workFrom: '',
      workTo: '',
      is24Hour: false,
    },
    wednesday: {
      workFrom: '',
      workTo: '',
      is24Hour: false,
    },
    thursday: {
      workFrom: '',
      workTo: '',
      is24Hour: false,
    },
    friday: {
      workFrom: '',
      workTo: '',
      is24Hour: false,
    },
    saturday: {
      workFrom: '',
      workTo: '',
      is24Hour: false,
    },
    sunday: {
      workFrom: '',
      workTo: '',
      is24Hour: false,
    },
  };
}

async function onSave() {
  if (!touchForm() || !touchCustomErrors()) {
    return;
  }

  let successToastText = translate('page.i13n-schedules-item.toastCreated');
  let errorToastText = translate('page.i13n-schedules-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.i13n-schedules-item.toastUpdated');
      errorToastText = translate('page.i13n-schedules-item.toastErrorUpdated');

      // @ts-ignore
      await api.locale.schedule.updateSchedule(Number(id), form.value);
    } else {
      // @ts-ignore
      await api.locale.schedule.postSchedule(form.value);
    }

    toastStore.addToast({ title: successToastText });

    cancelClicked();
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  } finally {
    isLoading.value = false;
  }
}

function onUpdateAlwaysAroundTheClock() {
  form.value = {
    ...form.value,
    ...getInitWorkDays(),
  };
}

function onUpdateAroundTheClockItem(key: string) {
  // @ts-ignore
  form.value[key].workFrom = '';
  // @ts-ignore
  form.value[key].workTo = '';
}

async function onUpdateWarehouses(items: string[]) {
  const { id } = route.params;

  await api.locale.schedule.syncScheduleStores(Number(id), items);

  warehouses.value = items;
}

onMounted(async () => {
  const { id } = route.params;

  if (id !== CREATE_MODE) {
    const { data } = await api.locale.schedule.getScheduleById(Number(id));

    const days = Object.keys(Days).reduce((acc, item) => {
      // @ts-ignore
      acc[item] = {
        // @ts-ignore
        workFrom: data[item]?.workFrom ?? '',
        // @ts-ignore
        workTo: data[item]?.workTo ?? '',
      };

      return acc;
    }, {});

    // @ts-ignore
    form.value = {
      scheduleId: String(data.scheduleId),
      activity: data.activity as boolean,
      name: data.name,
      ...days,
    };

    warehouses.value = data.storehouses?.map((item) => item.storeId) ?? [];
  }
});

</script>

<style scoped lang="scss">
.schedule-item {
  &__input {
    margin-bottom: 24px;
    max-width: 640px;
  }

  &__row-block {
    max-width: 640px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 8px;
    margin-bottom: 24px;
  }

  &__columns {
    display: grid;
    background-color: color('white');
    box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.07);
    border-radius: 12px;
    padding: 20px;

    &--two-rows {
      gap: 64px;
      grid-template-columns: 1fr 1fr;
    }

    &:not(:last-child) {
      margin-bottom: 20px;
    }
  }

  &__description {
    display: flex;
    gap: 8px;
    color: color('secondary-gray-4');
    margin-bottom: 28px;
  }

  &__schedule-item {
    display: grid;
    grid-template-columns: 200px auto 1fr;
    gap: 32px;

    &:not(:last-child) {
      margin-bottom: 24px;
    }
  }

  &__schedule-item-title {
    @include fontSemi16;

    align-self: center;
  }

  &__schedule-item-time {
    display: flex;
    gap: 8px;
  }

  &__schedule-item-checkbox {
    align-self: center;
  }

  &__always-around-the-clock {
    margin-bottom: 28px;
    display: flex;
  }

  &__time-select {
    width: 200px;
  }

  &__title {
    @include fontBold20;

    margin-bottom: 20px;
  }
}
</style>
