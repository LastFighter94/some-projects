<template>
  <modalDialog
    max-width="640px"
    :title="item ? $t('page.i13n-cities.editItem') : $t('page.i13n-cities.newItem')"
    :loader-status="loaderStatus"
    v-model:visible="visibleDialog"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('form')">
      <formSelect
        :label="$t('page.i13n-cities.region')"
        :placeholder="$t('page.i13n-cities.selectRegion')"
        v-model:value="form.regionId"
        :options="regionOptions"
        :is-loading="isLoadingRegionOptions"
        :error-message="errorMessages['regionId']"
        :rules="rules.regionId"
        @blur="validationTouch('regionId')"
      />

      <formInput
        :label="$t('page.i13n-cities.city')"
        :placeholder="$t('page.i13n-cities.enterCity')"
        v-model:value="form.name"
        :error-message="errorMessages['name']"
        :rules="rules.name"
        @blur="validationTouch('name')"
      />

      <formInput
        :label="$t('page.i13n-cities.decName')"
        :placeholder="$t('page.i13n-cities.decName')"
        v-model:value="form.decName"
        :error-message="errorMessages['decName']"
        :rules="rules.decName"
        @blur="validationTouch('decName')"
      />

      <formInput
        :label="$t('page.i13n-cities.prefix')"
        :placeholder="$t('page.i13n-cities.prefix')"
        v-model:value="form.prefix"
        :error-message="errorMessages['prefix']"
        :rules="rules.prefix"
        @blur="validationTouch('prefix'); stopTransliterate()"
      />

      <formInput
        :label="$t('page.i13n-cities.cityCode')"
        :placeholder="$t('page.i13n-cities.enterCityCode')"
        v-model:value="form.cityId"
        :error-message="errorMessages['cityId']"
        :rules="rules.cityId"
        :disabled="Boolean(item)"
        @blur="validationTouch('cityId')"
      />

      <div :class="b('row-block')">
        <formInput
          :label="$t('page.i13n-cities.latitude')"
          :placeholder="$t('page.i13n-cities.coordsFormat')"
          v-model:value="form.latitude"
          :error-message="errorMessages['latitude']"
          mask="##.########"
          :rules="rules.latitude"
          @blur="validationTouch('latitude')"
        />

        <formInput
          :label="$t('page.i13n-cities.longitude')"
          :placeholder="$t('page.i13n-cities.coordsFormat')"
          v-model:value="form.longitude"
          :error-message="errorMessages['longitude']"
          mask="##.########"
          :rules="rules.longitude"
          @blur="validationTouch('longitude')"
        />
      </div>

      <formSelect
        :label="$t('page.i13n-cities.storesIds')"
        v-model:value="form.storesIds"
        :is-multiple="true"
        :async-options-composable="useStoreOptions"
      />

      <formSwitcher
        :label="$t('page.i13n-cities.activity')"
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
          can-click-on-disabled
          :gaps="FormButtonGaps.medium"
          @click="saveItem"
        >
          {{ $t('modal.confirm.save') }}
        </formButton>
      </div>
    </template>
  </modalDialog>
</template>

<script setup lang="ts">
import { onMounted, PropType, reactive, ref, watch } from 'vue';
import pick from 'lodash/pick';
import { modalDialog } from '@/components/modal/dialog';
import { EditModalEvents } from '@/pages/i13n/countries/edit-modal/model.ts';
import { useStyle } from '@/utils/style.ts';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { formInput } from '@/components/form/input';
import { formSwitcher } from '@/components/form/switcher';
import { initVuelidate } from '@/utils/validations';
import { formButton } from '@/components/form/button';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import { CityDto } from '@/api/generated/locale';
import api from '@/api';
import { formSelect } from '@/components/form/select';
import { clearObject } from '@/helpers/object.ts';
import { fetchRegions, isLoadingRegionOptions, regionOptions } from '@/pages/i13n/shared/select-options-value';
import { useTransliterate } from '@/composables/use-transliterate';
import { useStoreOptions } from '@/composables/async-data-options/useStoreOptions.ts';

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
    type: Object as PropType<CityDto | null>,
    default: () => null,
  },
});

const { b } = useStyle('i13n-edit-modal');

const visibleDialog = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);

const iniForm = () => {
  const oldData = props.item || {};
  const initialData = {
    regionId: '',
    name: '',
    decName: '',
    prefix: '',
    cityId: '',
    latitude: '',
    longitude: '',
    activity: true,
    storesIds: [],
  };

  return {
    ...initialData,
    ...pick(oldData, Object.keys(initialData)),
  };
};

const form = reactive(iniForm());

const { stopTransliterate } = useTransliterate(form, 'name', ['prefix']);

const rules = {
  name: ['required'],
  decName: ['required'],
  prefix: ['urlPath'],
  cityId: ['required'],
  regionId: ['required'],
  latitude: ['required'],
  longitude: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

watch(() => props.visible, (visible: boolean) => {
  visibleDialog.value = visible;
});

onMounted(() => {
  fetchRegions();

  if (form.cityId) {
    stopTransliterate();
  }
});

function emitVisibleDialog(value: boolean) {
  emit(EditModalEvents.updateVisible, value);
}

async function saveItem() {
  if (!isValidForm.value) {
    touchForm();
    return;
  }

  loaderStatus.value = BlockLoaderStatuses.loading;

  try {
    let result = {};

    const newData: CityDto = clearObject({
      ...form,
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
    });

    if (props.item) {
      const { data } = await api.locale.city.updateCity(newData.cityId, newData);
      result = data;
    } else {
      const { data } = await api.locale.city.postCity(newData);
      result = data;
    }

    loaderStatus.value = BlockLoaderStatuses.success;
    emit(EditModalEvents.saved, {
      ...props.item,
      ...result,
    });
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
}
</style>
