<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :name="isEdit ? form.name : ''"
    :is-create-page="!isEdit"
    :is-loading="isLoading"
    @save="saveClicked"
    @cancel="cancelClicked"
  >
    <div :class="b('columns')">
      <div :class="b('column')">
        <formInput
          v-model:value="form.id"
          :class="b('item')"
          tooltip-text="1"
          disabled
          :label="$t('page.labels-item.id')"
          :placeholder="$t('page.labels-item.textPlaceholder')"
        />

        <formInput
          v-model:value="form.name"
          :class="b('item')"
          tooltip-text="1"
          :label="$t('page.labels-item.name')"
          :placeholder="$t('page.labels-item.textPlaceholder')"
          :error-message="errorMessages['name']"
          :rules="rules['name']"
          @blur="validationTouch('name')"
        />

        <formInput
          v-model:value="form.code"
          :class="b('item')"
          tooltip-text="1"
          :label="$t('page.labels-item.code')"
          :placeholder="$t('page.labels-item.textPlaceholder')"
          :error-message="errorMessages['code']"
          :rules="rules['code']"
          @blur="validationTouch('code'); stopTransliterate()"
        />

        <formInput
          v-model:value="form.hint"
          :class="b('item')"
          tooltip-text="1"
          :label="$t('page.labels-item.text')"
          :placeholder="$t('page.labels-item.textPlaceholder')"
        />

        <formInput
          v-model:value="form.link"
          :class="b('item')"
          tooltip-text="1"
          :label="$t('page.labels-item.link')"
          :placeholder="$t('page.labels-item.textPlaceholder')"
        />

        <formSelect
          v-model:value="form.regionIds as Array<SelectValue>"
          :is-multiple="true"
          :class="b('item')"
          tooltip-text="1"
          :async-options-composable="useRegionOptions"
          :label="$t('page.labels-item.region')"
        />

        <addProductsForm
          product-key="rootId"
          v-model:values="labelProductIds" />
      </div>

      <div :class="b('column')">
        <form-input
          v-model:value="form.priority"
          :class="b('item')"
          tooltip-text="1"
          :type="FormInputTypes.number"
          mask="###"
          :label="$t('page.labels-item.priority')"
        />

        <div :class="b('item')">
          <formUploadFile
            v-model:value="form.file"
            accept="image/svg+xml"
            :view="FormUploadFileViews.secondary"
            tooltip-text="1"
            is-image-file
            :can-clear="true"
            :groups="[{ label: 'svg', value: MultimediaGroup.productLabelIcon }]"
            :is-loading="isLoadingIcon"
            :label="$t('page.labels-item.image')"
            @select-files="onSelectIconFile"
            @select-from-library="onSelectIconFileFromLibrary"
          />
        </div>

        <div :class="b('row-block')">
          <formInput
            :label="$t('page.labels-item.colorText')"
            v-model:value="form.colorText"
            maxlength="6"
            is-color-picker
            tooltip-text="1"
          />

          <formInput
            :label="$t('page.labels-item.colorBg')"
            v-model:value="form.colorBackground"
            maxlength="6"
            is-color-picker
            tooltip-text="1"
          />
        </div>

        <formLabel
          :label="$t('page.labels-item.activity')"
          tooltip-text="1"
          :class="b('label')"
        />

        <div :class="b('row-block')">
          <formDatepicker
            v-model:value="form.activeDateStart"
            :placeholder="$t('page.labels-item.startDate')"
          />

          <formSelect
            v-model:value="form.activeTimeStart"
            :placeholder="$t('page.labels-item.startTime')"
            :options="workTimeOptions"
          />
        </div>

        <div :class="b('row-block')">
          <formDatepicker
            v-model:value="form.activeDateTo"
            :placeholder="$t('page.labels-item.endDate')"
          />

          <formSelect
            v-model:value="form.activeTimeTo"
            :placeholder="$t('page.labels-item.endTime')"
            :options="workTimeOptions"
          />
        </div>

        <formSelect
          v-model:value="form.location"
          :class="b('item')"
          tooltip-text="1"
          :options="locationOptions"
          :label="$t('page.labels-item.position')"
        />

        <formSelect
          v-model:value="form.type"
          :class="b('item')"
          tooltip-text="1"
          :options="typeOptions"
          :label="$t('page.labels-item.type')"
        />
      </div>
    </div>
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import pick from 'lodash/pick';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { formInput } from '@/components/form/input';
import { formLabel } from '@/components/form/label';
import { formDatepicker } from '@/components/form/datepicker';
import { formSelect } from '@/components/form/select';
import { formUploadFile } from '@/components/form/upload-file';
import { ChooseFromLibraryParams, FormUploadFileViews } from '@/components/form/upload-file/model.ts';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import { addProductsForm } from '@/pages/shared/add-products-form';
import { workTimeOptions } from '@/utils/workTime';
import { LabelRequest, LabelRequestLocationEnum, LabelRequestTypeEnum } from '@/api/generated/locale';
import { useTransliterate } from '@/composables/use-transliterate';
import { FormSelectOption, SelectValue } from '@/components/form/select/model.ts';
import { FormInputTypes } from '@/components/form/input/model.ts';
import { useRegionOptions } from '@/composables/async-data-options/useRegionOptions.ts';
import { MultimediaFormatted, MultimediaGroup } from '@/composables/multimedia/model.ts';
import { useMultimedia } from '@/composables/multimedia';
import { useStatusToastStore } from '@/features/base/status-toast';
import api from '@/api';
import { formatDate } from '@/helpers/date.ts';

const { b } = useStyle('labels-item');

const route = useRoute();
const router = useRouter();
const multimedia = useMultimedia();
const toastStore = useStatusToastStore();

const initForm = (data: Partial<LabelRequest> = {}) => {
  const initialData = {
    id: '',
    code: '',
    name: '',
    hint: '',
    link: '',
    priority: 0,
    file: undefined,
    colorText: '#ffffff',
    colorBackground: '#000000',
    location: undefined,
    type: LabelRequestTypeEnum.Label,
    regionIds: [] as Array<SelectValue>,

    activeDateStart: '',
    activeTimeStart: '',
    activeDateTo: '',
    activeTimeTo: '',
  };

  if (data.activeFrom) {
    initialData.activeDateStart = formatDate(data.activeFrom, 'YYYY-MM-DD');
    initialData.activeTimeStart = formatDate(data.activeFrom, 'HH:mm');
  }

  if (data.activeTo) {
    initialData.activeDateTo = formatDate(data.activeTo, 'YYYY-MM-DD');
    initialData.activeTimeTo = formatDate(data.activeTo, 'HH:mm');
  }

  return {
    ...initialData,
    ...pick(data, Object.keys(initialData)),
  };
};

const form = reactive(initForm());
const labelProductIds = ref<Array<string>>([]);

const rules = {
  name: ['required'],
  code: ['required'],
};

const isLoading = ref(false);

const locationOptions: Array<FormSelectOption> = [
  { label: 'Десктоп', value: LabelRequestLocationEnum.Desktop },
  { label: 'Планшет', value: LabelRequestLocationEnum.Tablet },
  { label: 'Мобильная версия', value: LabelRequestLocationEnum.Mobile },
  { label: 'Страница товара', value: LabelRequestLocationEnum.CardProduct },
  { label: 'Карточка товара', value: LabelRequestLocationEnum.ProductTile },
];

const typeOptions: Array<FormSelectOption> = [
  { label: 'Лейбл', value: LabelRequestTypeEnum.Label },
];

const { stopTransliterate } = useTransliterate(form, 'name', ['code']);

const { isValidForm, touchForm, validationTouch, errorMessages } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

onMounted(async () => {
  if (!isEdit.value) {
    return;
  }

  try {
    isLoading.value = true;
    const { id } = route.params;
    const { data } = await api.locale.label.getById3(Number(id));
    stopTransliterate();

    let formattedRegions: Array<string> = [];
    if (data.regions && data.regions.length) {
      formattedRegions = data.regions.map((reg) => String(reg.regionId));
    }

    Object.assign(form, initForm({
      ...data,
      regionIds: formattedRegions as unknown as LabelRequest['regionIds'],
    }));

    const { data: labelsData } = await api.product.product.getProductIdsByLabelId(String(id));

    labelProductIds.value = labelsData || [];
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }
});

async function saveClicked() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.labels-item.toastCreated');
  let errorToastText = translate('page.labels-item.toastErrorCreated');
  let labelId;

  try {
    isLoading.value = true;

    if (isEdit.value) {
      const { id } = route.params;
      successToastText = translate('page.labels-item.toastUpdated');
      errorToastText = translate('page.labels-item.toastErrorUpdated');

      const { data } = await api.locale.label.update3(Number(id), formData());
      labelId = data.id;
    } else {
      const { data } = await api.locale.label.create3(formData());
      labelId = data.id;
    }

    if (labelId) {
      await api.product.product.bindLabel({
        labelId: String(labelId),
        productRootIds: (labelProductIds.value || []) as unknown as Set<string>,
      });
    }

    router.back();

    toastStore.addToast({ title: successToastText });
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);

    toastStore.addToast({ title: errorToastText, isError: true });
  } finally {
    isLoading.value = false;
  }
}

function cancelClicked() {
  router.back();
}

function formData(): LabelRequest {
  const data: LabelRequest = {};
  const keys = ['code', 'name', 'hint', 'link', 'priority', 'file', 'colorText', 'colorBackground', 'activeFrom', 'activeTo', 'location', 'type', 'regionIds'];

  Object.assign(data, pick(form, keys));

  if (form.activeDateStart && form.activeTimeStart) {
    const date = formatDate(form.activeDateStart, 'YYYY-MM-DD');
    data.activeFrom = formatDate(`${date} ${form.activeTimeStart}`, 'YYYY-MM-DDTHH:mm:ss');
  }

  if (form.activeDateTo && form.activeTimeTo) {
    const date = formatDate(form.activeDateTo, 'YYYY-MM-DD');
    data.activeTo = formatDate(`${date} ${form.activeTimeTo}`, 'YYYY-MM-DDTHH:mm:ss');
  }

  if (!data.location) {
    data.location = undefined;
  }

  return data;
}

const isLoadingIcon = ref(false);
async function onSelectIconFile(files: Array<File>) {
  isLoadingIcon.value = true;
  const res = await multimedia.upload(files[0], MultimediaGroup.productLabelIcon);
  isLoadingIcon.value = false;

  if (res?.formatted) {
    form.file = res?.formatted as MultimediaFormatted;
  }
}

function onSelectIconFileFromLibrary({ files }: ChooseFromLibraryParams) {
  const file = files[0];

  if (file && file.formatted) {
    form.file = file?.formatted as MultimediaFormatted;
  }
}
</script>

<style scoped lang="scss">
.labels-item {
  &__columns {
    display: grid;
    gap: 64px;
    grid-template-columns: 1fr 1fr;
  }

  &__item {
    max-width: 640px;
    margin-bottom: 24px;
  }

  &__label {
    margin-bottom: 4px;
  }

  &__row-block {
    max-width: 640px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 8px;
    margin-bottom: 24px;
  }
}
</style>
