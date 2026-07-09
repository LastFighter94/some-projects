<template>
  <modalDialog
    max-width="640px"
    :title="item ? $t('page.i13n-metros.editItem') : $t('page.i13n-metros.newItem')"
    :loader-status="loaderStatus"
    v-model:visible="visibleDialog"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('form')">
      <formInput
        :label="$t('page.i13n-metros.name')"
        :placeholder="$t('page.i13n-metros.enterMetroName')"
        v-model:value="form.name"
        :error-message="errorMessages['name']"
        :rules="rules.name"
        @blur="validationTouch('name')"
      />

      <formInput
        v-if="Boolean(item)"
        :label="$t('page.i13n-metros.code')"
        :placeholder="$t('page.i13n-metros.enterMetroCode')"
        v-model:value="form.code"
        :type="FormInputTypes.number"
        :error-message="errorMessages['code']"
        :disabled="Boolean(item)"
        @blur="validationTouch('code')"
      />

      <formInput
        :label="$t('page.i13n-metros.color')"
        :placeholder="$t('page.i13n-metros.enterMetroColor')"
        v-model:value="form.color"
        maxlength="6"
        :error-message="errorMessages['color']"
        :rules="rules.color"
        @input="onUpdateColor"
        @blur="validationTouch('color')"
      />

      <formInput
        :label="$t('page.i13n-metros.urlPrefix')"
        v-model:value="form.prefix"
        :error-message="errorMessages['prefix']"
        :rules="rules.prefix"
        @blur="validationTouch('prefix')"
      />

      <formSelect
        :label="$t('page.i13n-metros.region')"
        v-model:value="form.regionsIds"
        is-multiple
        :options="regionOptions"
        :is-loading="isLoadingRegionOptions"
      />

      <div :class="b('row-block')">
        <formInput
          :label="$t('page.i13n-metros.latitude')"
          :placeholder="$t('page.i13n-metros.enterMetroFormat')"
          v-model:value="form.latitude"
          mask="##.#######"
          :error-message="errorMessages['latitude']"
          :rules="rules.latitude"
          @blur="validationTouch('latitude')"
        />

        <formInput
          :label="$t('page.i13n-metros.longitude')"
          :placeholder="$t('page.i13n-metros.enterMetroFormat')"
          v-model:value="form.longitude"
          mask="##.#######"
          :error-message="errorMessages['longitude']"
          :rules="rules.longitude"
          @blur="validationTouch('longitude')"
        />
      </div>

      <formSelect
        :label="$t('page.i13n-metros.store')"
        v-model:value="form.storesIds"
        is-multiple
        :async-options-composable="useStoresOptions"
      />

      <formSwitcher
        :label="$t('page.i13n-metros.activity')"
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
          @click="saveItem">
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
import { EditModalEvents } from '@/pages/i13n/metros/edit-modal/model.ts';
import { useStyle } from '@/utils/style.ts';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { formInput } from '@/components/form/input';
import { formSwitcher } from '@/components/form/switcher';
import { initVuelidate } from '@/utils/validations';
import { formButton } from '@/components/form/button';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import { MetroResponseDto } from '@/api/generated/locale';
import api from '@/api';
import { FormInputTypes } from '@/components/form/input/model.ts';
import { clearObject } from '@/helpers/object.ts';
import {
  fetchRegions,
  regionOptions,
  isLoadingRegionOptions,
  fetchStores,
} from '@/pages/i13n/shared/select-options-value';
import { formSelect } from '@/components/form/select';
import { useStoresOptions } from '@/composables/async-data-options/useStoresOptions';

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
    type: Object as PropType<MetroResponseDto | null>,
    default: () => null,
  },
});

const { b } = useStyle('i13n-edit-modal');

const visibleDialog = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);

const iniForm = () => {
  const oldData = props.item || {};
  const initialData = {
    code: '',
    name: '',
    color: '',
    latitude: '',
    longitude: '',
    prefix: '',
    regionsIds: [],
    storesIds: [],
    activity: true,
  };

  return {
    ...initialData,
    ...pick(oldData, Object.keys(initialData)),
  };
};

const form = reactive(iniForm());

const rules = {
  name: ['required'],
  color: ['required', 'color'],
  latitude: ['required'],
  longitude: ['required'],
  prefix: ['required', 'urlPath'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

watch(() => props.visible, (visible: boolean) => {
  visibleDialog.value = visible;
});

onMounted(() => {
  fetchRegions();
  fetchStores();
});

function emitVisibleDialog(value: boolean) {
  emit(EditModalEvents.updateVisible, value);
}

function onUpdateColor(e: Event) {
  form.color = String((e.target as HTMLInputElement).value).toUpperCase();
}

async function saveItem() {
  if (!isValidForm.value) {
    touchForm();
    return;
  }

  loaderStatus.value = BlockLoaderStatuses.loading;

  const newData: MetroResponseDto = clearObject({
    ...form,
    code: Number(form.code),
    latitude: Number(form.latitude),
    longitude: Number(form.longitude),
  });

  try {
    let result = {};

    if (props.item) {
      const { data } = await api.locale.metro.updateMetro(newData.code, newData);
      result = data;
    } else {
      const { data } = await api.locale.metro.postMetro(newData);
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
