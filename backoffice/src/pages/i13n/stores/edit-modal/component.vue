<template>
  <modalDialog
    max-width="640px"
    :title="item ? $t('page.i13n-stores.editItem') : $t('page.i13n-stores.newItem')"
    :loader-status="loaderStatus"
    v-model:visible="visibleDialog"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('form')">
      <formInput
        :label="$t('page.i13n-stores.name')"
        :placeholder="$t('page.i13n-stores.enterName')"
        v-model:value="form.name"
        :error-message="errorMessages['name']"
        :rules="rules.name"
        @blur="validationTouch('name')"
      />

      <formSelect
        :label="$t('page.i13n-stores.baseStore')"
        :placeholder="$t('ui.select.placeholder')"
        v-model:value="form.storeInfo.baseStoreId"
        :options="baseStoreOptions"
        :is-loading="isOptionsLoading"
        :rules="rules.storeInfo.baseStoreId"
        :error-message="errorMessages['storeInfo.baseStoreId']"
        @blur="validationTouch('storeInfo.baseStoreId')"
      />

      <formInput
        :label="$t('page.i13n-stores.code')"
        :placeholder="$t('page.i13n-stores.enterCode')"
        v-model:value="form.storeId"
        :error-message="errorMessages['storeId']"
        :rules="rules.storeId"
        :disabled="Boolean(item)"
        @blur="validationTouch('storeId')"
      />

      <formSelect
        :label="$t('page.i13n-stores.brandId')"
        v-model:value="form.brandId"
        :options="storehouseBrandOptions"
        :is-loading="isLoadingStorehouseBrandOptions"
      />

      <formSelect
        :label="$t('page.i13n-stores.storeTypeCode')"
        :placeholder="$t('ui.select.placeholder')"
        :options="storeTypesOptions"
        :is-loading="isOptionsLoading"
        v-model:value="form.typeId"
        :error-message="errorMessages['typeId']"
        :rules="rules.typeId"
        @blur="validationTouch('typeId')"
      />

      <formSelect
        :label="$t('page.i13n-stores.inn')"
        :placeholder="$t('page.i13n-stores.enterInn')"
        mask="############"
        v-model:value="form.storeInfo.legalEntityIds"
        :is-multiple="true"
        :options="legalEntitiesOptions"
        :error-message="errorMessages['inn']"
        @blur="validationTouch('inn')"
      />

      <formInput
        :label="$t('page.i13n-stores.address')"
        :placeholder="$t('page.i13n-stores.enterAddress')"
        v-model:value="form.storeInfo.address"
        :error-message="errorMessages['storeInfo.address']"
        @blur="validationTouch('storeInfo.address')"
      />

      <formTextarea
        :label="$t('page.i13n-stores.howToGet')"
        v-model:value="form.storeInfo.howToGet"
      />

      <formInput
        :label="$t('page.i13n-stores.paymentMethod')"
        v-model:value="form.storeInfo.paymentMethod"
      />

      <formTextarea
        :label="$t('page.i13n-stores.additionalInfo')"
        v-model:value="form.storeInfo.additionalInfo"
      />

      <div :class="b('row-block')">
        <formInput
          :label="$t('page.i13n-stores.latitude')"
          :placeholder="$t('page.i13n-stores.enterCoordsFormat')"
          v-model:value="form.storeInfo.latitude"
          :rules="rules.storeInfo.latitude"
          mask="##.#######"
          :error-message="errorMessages['storeInfo.latitude']"
          @blur="validationTouch('storeInfo.latitude')"
        />

        <formInput
          :label="$t('page.i13n-stores.longitude')"
          :placeholder="$t('page.i13n-stores.enterCoordsFormat')"
          v-model:value="form.storeInfo.longitude"
          :rules="rules.storeInfo.longitude"
          mask="##.#######"
          :error-message="errorMessages['storeInfo.longitude']"
          @blur="validationTouch('storeInfo.longitude')"
        />
      </div>

      <div :class="b('row-block')">
        <formInput
          :label="$t('page.i13n-stores.phone')"
          :placeholder="$t('page.i13n-stores.enterPhone')"
          mask="phone-full"
          v-model:value="form.storeInfo.phone"
          :error-message="errorMessages['phone']"
          @blur="validationTouch('phone')"
        />

        <formInput
          :label="$t('page.i13n-stores.email')"
          :placeholder="$t('page.i13n-stores.enterEmail')"
          v-model:value="form.storeInfo.email"
          :rules="rules.storeInfo.email"
          :error-message="errorMessages['storeInfo.email']"
          @blur="validationTouch('storeInfo.email')"
        />
      </div>

      <div>
        <formLabel :label="$t('page.i13n-stores.workTime')" />

        <div v-if="currentSchedule" :class="b('schedule')">
          <div :class="b('schedule-name')">{{ currentSchedule.label }}</div>
          <div :class="b('schedule-actions')">
            <uiIcon name="pencil" :class="b('schedule-icon')" @click="isAddScheduleDialogVisible = true" />
            <uiIcon name="delete" :class="b('schedule-icon')" @click="onClickRemoveSchedule" />
          </div>
        </div>

        <div
          v-if="!currentSchedule"
          :class="b('add-schedule', {
            disabled: Boolean(form.storeInfo.is24Hour),
          })"
          @click="isAddScheduleDialogVisible = true"
        >
          <uiIcon name="plus-circle" :size="24" />

          <span>{{ $t('page.i13n-stores.addSchedule') }}</span>
        </div>

        <!--        <formCheckbox-->
        <!--          :class="b('work-24')"-->
        <!--          label="Круглосуточно"-->
        <!--          v-model:value="form.storeInfo.is24Hour"-->
        <!--          @update:value="onUpdate24Hour"-->
        <!--        />-->
      </div>

      <formSelect
        :label="$t('page.i13n-stores.region')"
        :placeholder="$t('ui.select.placeholder')"
        :options="regionOptions"
        :is-loading="isOptionsLoading"
        is-multiple
        v-model:value="form.storeInfo.regionIds"
        :rules="rules.storeInfo.regionIds"
        :error-message="errorMessages['storeInfo.regionIds']"
        @blur="validationTouch('storeInfo.regionIds')"
      />

      <formSelect
        :label="$t('page.i13n-stores.cities')"
        is-multiple
        v-model:value="form.storeInfo.citiesIds"
        :async-options-composable="useCityOptions"
      />

      <formSelect
        :label="$t('page.i13n-stores.metro')"
        :placeholder="$t('ui.select.placeholder')"
        is-multiple
        v-model:value="form.storeInfo.metroIds"
        :error-message="errorMessages['metroIds']"
        @blur="validationTouch('metroIds')"
        :async-options-composable="useMetroOptions"
      />

      <formSwitcher
        :label="$t('page.i13n-stores.activity')"
        v-model:value="form.activity"
      />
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
          :disabled="!isValidForm"
          :gaps="FormButtonGaps.medium"
          can-click-on-disabled
          @click="saveItem"
        >
          {{ $t('modal.confirm.save') }}
        </formButton>
      </div>
    </template>

    <i13nEditModalAddSchedule
      v-if="isAddScheduleDialogVisible"
      v-model:visible="isAddScheduleDialogVisible"
      v-model:scheduleId="form.storeInfo.scheduleId"
      @saved="fetchSchedules"
      :items="scheduleOptions"
    />
  </modalDialog>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { reactive, ref, watch, onMounted, computed } from 'vue';
import merge from 'lodash/merge';
import cloneDeep from 'lodash/cloneDeep';
import { modalDialog } from '@/components/modal/dialog';
import { EditModalEvents } from '@/pages/i13n/metros/edit-modal/model.ts';
import { useStyle } from '@/utils/style.ts';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { formInput } from '@/components/form/input';
import { formTextarea } from '@/components/form/textarea';
import { formSelect } from '@/components/form/select';
import { initVuelidate } from '@/utils/validations';
import { formButton } from '@/components/form/button';
import { formLabel } from '@/components/form/label';
import { formSwitcher } from '@/components/form/switcher';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import type { StoreDto, StoreInfoDto, StoreResponseDto } from '@/api/generated/locale';
import { uiIcon } from '@/components/ui/icon';
import api from '@/api';
import {
  fetchStoreTypes,
  fetchMetros,
  fetchRegions,
  regionOptions,
  storeTypesOptions,
  baseStoreOptions,
  fetchBaseStories,
  fetchLegalEntites,
  legalEntitiesOptions,
} from '@/pages/i13n/shared/select-options-value';
import { useCityOptions } from '@/composables/async-data-options/useCityOptions.ts';
import { useMetroOptions } from '@/composables/async-data-options/useMetroOptions';
import { useStorehouseBrandOptions } from '@/composables/sync-data-options/useStorehouseBrandOptions';
import { i13nEditModalAddSchedule } from './add-schedule';
import { FormSelectOption } from '@/components/form/select/model';

const emit = defineEmits(Object.values(EditModalEvents));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
  item: {
    type: Object as PropType<StoreResponseDto | null>,
    default: () => null,
  },
});

const { b } = useStyle('i13n-edit-modal');

const visibleDialog = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const isAddScheduleDialogVisible = ref(false);
const scheduleOptions = ref<FormSelectOption[]>([]);

const { fetchStorehouseBrandOptions, isLoadingStorehouseBrandOptions, storehouseBrandOptions } = useStorehouseBrandOptions();

const iniForm = () => {
  const oldData = {
    ...props.item,
    // workTo: props.item?.workTime?.split(' - ')[1],
    // workFrom: props.item?.workTime?.split(' - ')[0],
    storeInfo: {
      ...props.item?.storeInfo,
      baseStoreId: props.item?.storeInfo?.baseStore?.baseStoreId,
      metroIds: props.item?.storeInfo?.metro?.map((item) => item.code),
      regionIds: props.item?.storeInfo?.region?.map((item) => item.regionId),
      legalEntityIds: props.item?.storeInfo?.legalEntities?.map((item) => item.legalEntityId),
      citiesIds: props.item?.storeInfo?.cities?.map((item) => item.cityId),
    },
  };

  const initialData = {
    name: '',
    storeId: '',
    typeId: '',
    brandId: '',
    activity: true,
    // workTo: '',
    // workFrom: '',
    storeInfo: {
      baseStoreId: '',
      legalEntityIds: [],
      address: '',
      phone: '',
      email: '',
      latitude: '',
      longitude: '',
      additionalInfo: '',
      paymentMethod: '',
      howToGet: '',
      is24Hour: false,
      regionIds: [],
      metroIds: [],
      citiesIds: [],
    },
  };

  return merge({ ...initialData }, { ...oldData });
};

const form = reactive(iniForm());

const rules = {
  storeId: ['required'],
  name: ['required'],
  typeId: ['required'],
  storeInfo: {
    baseStoreId: ['required'],
    email: ['email'],
    regionIds: ['required'],
    latitude: ['required'],
    longitude: ['required'],
  },
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isOptionsLoading = ref(false);

const currentSchedule = computed(() => {
  const scheduleId = form?.storeInfo?.scheduleId ? Number(form?.storeInfo?.scheduleId) : null;

  if (!scheduleId) {
    return null;
  }

  return scheduleOptions.value.find((item) => Number(item.value) === scheduleId);
});

onMounted(async () => {
  try {
    isOptionsLoading.value = true;

    await Promise.all([
      fetchSchedules(),
      fetchStoreTypes(),
      fetchMetros(),
      fetchRegions(),
      fetchBaseStories(),
      fetchLegalEntites(),
      fetchStorehouseBrandOptions(),
    ]);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
  } finally {
    isOptionsLoading.value = false;
  }
});

watch(() => props.visible, (visible: boolean) => {
  visibleDialog.value = visible;
});

function emitVisibleDialog(value: boolean) {
  emit(EditModalEvents.updateVisible, value);
}

async function fetchSchedules() {
  const { data } = await api.locale.schedule.getAllSchedules({
    page: 1,
    size: 1000,
  });

  scheduleOptions.value = data.items?.map((item) => {
    return {
      label: item.name as string,
      value: item.scheduleId as number,
    };
  }) ?? [];
}

function onClickRemoveSchedule() {
  form.storeInfo.scheduleId = undefined;
}

// function onUpdate24Hour(value: boolean) {
//   if (value) {
//     onClickRemoveSchedule();
//   }
// }

async function saveItem() {
  if (!isValidForm.value) {
    touchForm();
    return;
  }

  loaderStatus.value = BlockLoaderStatuses.loading;

  const { storeInfo, ...rest } = form;
  // let workTime = '';

  // if (workFrom && workTo && workFrom !== 'undefined' && workTo !== 'undefined') {
  //   workTime = `${workFrom} - ${workTo}`;
  // }

  const newData: StoreDto = ({
    ...rest,
    // workTime,
    storeInfo: {
      ...storeInfo,
      longitude: storeInfo.longitude ? Number(storeInfo.longitude) : null,
      latitude: storeInfo.latitude ? Number(storeInfo.latitude) : null,
    } as StoreInfoDto,
  });

  try {
    let result = {};

    if (props.item) {
      const { data } = await api.locale.store.updateStore(newData.storeId, newData);
      result = data;
    } else {
      const { data } = await api.locale.store.postStore(newData);
      result = data;
    }

    loaderStatus.value = BlockLoaderStatuses.success;
    emit(EditModalEvents.saved, cloneDeep({
      ...props.item,
      ...result,
    }));
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
    loaderStatus.value = BlockLoaderStatuses.default;
  }
}
</script>

<style scoped lang="scss">
.i13n-edit-modal {
  display: block;

  &__footer {
    display: flex;
    justify-content: flex-end;
    grid-column-gap: 16px;
  }

  &__form {
    display: flex;
    flex-direction: column;
    grid-row-gap: 24px;
  }

  &__row-block {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 24px;
  }

  &__row-block-item {
    &--second {
      align-self: flex-end;
    }
  }

  &__work-24 {
    margin-top: 18px;
    margin-bottom: 12px;
  }

  &__add-schedule {
    @include font16;

    cursor: pointer;
    margin-top: 14px;
    display: inline-flex;
    gap: 8px;
    align-items: center;
    color: color('secondary-green');

    &--disabled {
      pointer-events: none;
      color: color('secondary-gray-3');
    }
  }

  &__schedule {
    margin-top: 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__schedule-name {
    @include font14;
  }

  &__schedule-actions {
    display: flex;
    gap: 8px;
    color: color('primary-blue')
  }

  &__schedule-icon {
    padding: 6px;
    cursor: pointer;
  }
}
</style>
