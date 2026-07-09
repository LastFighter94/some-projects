<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    without-background
    @save="onSave"
    @cancel="onCancel"
  >
    <div :class="b('island')">
      <div :class="b('columns')">
        <div :class="b('column')">
          <formInput
            v-model:value="form.id"
            :label="$t('page.banners-item.id')"
            :placeholder="$t('page.banners-item.generated')"
            disabled
            :class="b('item')"
          />

          <formTextarea
            v-model:value="form.name"
            :label="$t('page.banners-item.header')"
            :class="b('item')"
            :rules="rules.name"
            :error-message="errorMessages['name']"
            @blur="validationTouch('name')"
          />

          <formSelect
            v-model:value="form.locales"
            :label="$t('page.banners-item.locale')"
            :error-message="errorMessages['locales']"
            :class="b('item')"
            :rules="rules.locales"
            :options="localeOptions"
            :is-loading="isLoadingLocale"
            :disabled="isEdit"
            @blur="validationTouch('locales')"
            @select="onSelectLocale"
          />

          <formSelect
            v-model:value="form.slots"
            :label="$t('page.banners-item.slot')"
            :class="b('item')"
            :error-message="errorMessages['slots']"
            :options="slotOptions"
            :is-loading="isLoadingSlots"
            :disabled="isEdit"
            :rules="rules.slots"
            @blur="validationTouch('slots')"
            @select="() => {
              form.desktopBannerUrl = {}
              form.mobileBannerUrl = {}
              form.tabletBannerUrl = {}
            }"
          />

          <formInput
            v-model:value="form.url"
            :label="$t('page.banners-item.url')"
            :class="b('item')"
          />

          <formSelect
            v-model:value="form.regionIds"
            :label="$t('page.banners-item.region')"
            :class="b('item')"
            is-multiple
            :async-options-composable="useRegionOptions"
          />

          <formInput
            v-model:value="form.sortIndex"
            :label="$t('page.promotions-item.index')"
            :class="b('item')"
            mask="sortIndex"
            tooltip-text="1"
            @blur="validationTouch('sortIndex')"
          />
        </div>
        <div :class="b('column')">
          <formSwitcher
            v-model:value="form.active"
            :label="$t('page.banners-item.activity')"
            :class="b('item')"
          />

          <div :class="b('row')">
            <formDatepicker
              v-model:value="form.activeFrom"
              :label="$t('page.promotions-item.dateActivity')"
            />

            <formDatepicker
              v-model:value="form.activeTo"
            />
          </div>

          <div v-if="rules.desktopBannerUrl" :class="b('item')">
            <formUploadFile
              v-model:value="form.desktopBannerUrl"
              accept="image/*"
              :is-loading="isLoadingFiles[BannerTypeUrls.desktop]"
              :label="$t('page.banners-item.imageDesktop')"
              is-image-file
              :validate-height="slotImageSize?.height"
              :validate-width="slotImageSize?.width"
              :disabled="!form.slots.length"
              :rules="rules.desktopBannerUrl"
              :error-message="errorMessages['desktopBannerUrl']"
              @select-files="($event: File[]) => onSelectFile($event, BannerTypeUrls.desktop)"
            />
          </div>

          <div v-if="rules.tabletBannerUrl" :class="b('item')">
            <formUploadFile
              v-model:value="form.tabletBannerUrl"
              accept="image/*"
              :is-loading="isLoadingFiles[BannerTypeUrls.tablet]"
              :label="$t('page.banners-item.imageTablet')"
              is-image-file
              :validate-height="slotImageSize?.tabletHeight"
              :validate-width="slotImageSize?.tabletWidth"
              :disabled="!form.slots.length"
              :rules="rules.tabletBannerUrl"
              :error-message="errorMessages['tabletBannerUrl']"
              @select-files="($event: File[]) => onSelectFile($event, BannerTypeUrls.tablet)"
            />
          </div>

          <div v-if="rules.mobileBannerUrl" :class="b('item')">
            <formUploadFile
              v-model:value="form.mobileBannerUrl"
              accept="image/*"
              :is-loading="isLoadingFiles[BannerTypeUrls.mobile]"
              :label="$t('page.banners-item.imageMobile')"
              is-image-file
              :validate-height="slotImageSize?.mobileHeight"
              :validate-width="slotImageSize?.mobileWidth"
              :disabled="!form.slots.length"
              :rules="rules.mobileBannerUrl"
              :error-message="errorMessages['mobileBannerUrl']"
              @select-files="($event: File[]) => onSelectFile($event, BannerTypeUrls.mobile)"
            />
          </div>

          <formInput
            v-model:value="form.owner"
            :label="$t('page.banners-item.owner')"
            :class="b('item')"
          />

          <formInput
            v-model:value="form.adId"
            :label="$t('page.banners-item.adId')"
            :class="b('item')"
          />
        </div>
      </div>
    </div>

    <div :class="b('island')">
      <div :class="b('title')">{{ $t('page.banners-item.bindTitle') }}</div>

      <div :class="b('bind-by')">
        <formSelect
          v-model:value="currentBind"
          :options="bindOptions"
          :class="b('select')"
        />

        <div
          v-if="currentBind === BindValues.categories"
          :class="b('bind-container')"
        >
          <span :class="b('sub-title')">{{ $t('page.banners-item.categories') }}</span>

          <addCategoriesForm
            :values="categoryTreeItems"
            :view="AddCategoriesFormViews.secondary"
            modal-title="Выберите категорию:"
            add-button-text="Добавить категорию"
            without-label
            @update:values="onUpdateCategoryTreeItems"
          />
        </div>

        <div
          v-if="currentBind === BindValues.products"
          :class="b('bind-container')"
        >
          <span :class="b('sub-title')">{{ $t('page.banners-item.products') }}</span>

          <addProductsForm
            v-model:values="form.productIds"
            without-label
            table-with-delete
            :view="AddProductsFormViews.none"
            @update:values="$event => fetchProductsByIds($event)"
          />
        </div>
      </div>

      <bannersItemBinds
        :bind="currentBind"
        :items="bindItems"
        @delete="onDelete"
        @update="onUpdate"
      />
    </div>
  </catalogTemplatePageItem>

  <cancelFormModal
    v-if="isCancelModalVisible"
    v-model:visible="isCancelModalVisible"
    :title="cancelFormModalText.title"
    :subtitle="cancelFormModalText.subtitle"
    @cancel="goBack"
    @continue="isCancelModalVisible = false"
  />
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { formInput } from '@/components/form/input';
import { formTextarea } from '@/components/form/textarea';
import { formSelect } from '@/components/form/select';
import { formSwitcher } from '@/components/form/switcher';
import { formUploadFile } from '@/components/form/upload-file';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { useMultimedia } from '@/composables/multimedia';
import { composableParams } from '@/pages/content/model';
import { useLocaleOptions } from '@/composables/sync-data-options/useLocaleOptions';
import { FormSelectOption } from '@/components/form/select/model';
import { LocaleInfo } from '@/api/generated/cms';
import { BindValues, BannerTypeUrls } from './models';
import { addCategoriesForm } from '@/pages/shared/add-categories-form';
import { AddCategoriesFormViews } from '@/pages/shared/add-categories-form/model';
import { addProductsForm } from '@/pages/shared/add-products-form';
import { AddProductsFormViews } from '@/pages/shared/add-products-form/model.ts';
import { TreeItem } from '@/pages/shared/add-categories-form/categories-modal/model';
import { ProductDto } from '@/api/generated/product';
import { bannersItemBinds } from './banners-item-binds';
import { formDatepicker } from '@/components/form/datepicker';
import { useRegionOptions } from '@/composables/async-data-options/useRegionOptions.ts';

const { b } = useStyle('banners-item');

const toastStore = useStatusToastStore();
const multimedia = useMultimedia();
const { isLoadingLocale, fetchLocaleOptions, localeOptions } = useLocaleOptions();

const slots = ref<Record<string, FormSelectOption[]>>({});
const isLoadingSlots = ref(false);

const route = useRoute();
const router = useRouter();
const isCancelModalVisible = ref(false);

const form = ref<{
  id: undefined;
  name: string;
  slots: string;
  locales: {};
  desktopBannerUrl: {};
  mobileBannerUrl: {};
  tabletBannerUrl: {};
  url: string;
  owner: string;
  adId: string;
  productIds: string[];
  categoryIds: string[];
  searchQueries: string[];
  regionIds: string[];
  activeFrom: string,
  activeTo: string,
  active: boolean;
  sortIndex: number;
}>({
  id: undefined,
  name: '',
  slots: '',
  locales: {},
  desktopBannerUrl: {},
  mobileBannerUrl: {},
  tabletBannerUrl: {},
  url: '',
  owner: '',
  adId: '',
  productIds: [],
  categoryIds: [],
  searchQueries: [],
  regionIds: [],
  activeFrom: new Date().toISOString(),
  activeTo: new Date().toISOString(),
  active: true,
  sortIndex: 0,
});

const isLoading = ref(false);
const isLoadingFiles = ref({
  tabletBannerUrl: false,
  mobileBannerUrl: false,
  desktopBannerUrl: false,
});
const currentBind = ref<BindValues>(BindValues.products);
const categoryTreeItems = ref<TreeItem[]>([]);
const productItems = ref<ProductDto[]>([]);

const bindOptions: FormSelectOption[] = [
  {
    label: translate('page.banners-item.bindByQuery'),
    value: BindValues.query,
  },
  {
    label: translate('page.banners-item.bindByProducts'),
    value: BindValues.products,
  },
  {
    label: translate('page.banners-item.bindByCategories'),
    value: BindValues.categories,
  },
];

const slotImageSize = computed(() => {
  if (!form.value.slots) {
    return null;
  }

  const slot = slotOptions.value?.find((item) => item.value === form.value.slots);

  return {
    width: slot?.data?.width,
    height: slot?.data?.height,
    tabletWidth: slot?.data?.tabletWidth,
    tabletHeight: slot?.data?.tabletHeight,
    mobileWidth: slot?.data?.mobileWidth,
    mobileHeight: slot?.data?.mobileHeight,
  };
});

const rules = computed(() => {
  const items: {
    locales: string[];
    name: string[];
    slots: string[];
    desktopBannerUrl?: string[];
    mobileBannerUrl?: string[];
    tabletBannerUrl?: string[];
  } = {
    locales: ['required'],
    name: ['required'],
    slots: ['required'],
  };

  const { width, height, tabletWidth, tabletHeight, mobileWidth, mobileHeight } = slotImageSize.value ?? {};

  if (width && height) {
    items.desktopBannerUrl = [];

    if (form.value.active) {
      items.desktopBannerUrl.push('required');
    }

    items.desktopBannerUrl.push('fileImage');
  }

  if (mobileWidth && mobileHeight) {
    items.mobileBannerUrl = [];

    if (form.value.active) {
      items.mobileBannerUrl.push('required');
    }

    items.mobileBannerUrl.push('fileImage');
  }

  if (tabletWidth && tabletHeight) {
    items.tabletBannerUrl = [];

    if (form.value.active) {
      items.tabletBannerUrl.push('required');
    }

    items.tabletBannerUrl.push('fileImage');
  }

  return items;
});

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const slotOptions = computed(() => {
  if (!Object.keys(form.value.locales).length) {
    return [];
  }

  return slots.value[`${(form.value.locales as LocaleInfo).baseStoreId} - ${(form.value.locales as LocaleInfo).countryId}`];
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить добавление баннера?';
  let subtitle = 'Вы уверены, что хотите выйти?';

  if (isEdited.value && isEdit.value) {
    title = 'Выйти без сохранения изменений?';
    subtitle = 'Все несохраненные изменения будут удалены. Вы уверены, что хотите выйти?';
  }

  return {
    title,
    subtitle,
  };
});

const bindItems = computed(() => {
  if (currentBind.value === BindValues.products) {
    return productItems.value;
  }

  if (currentBind.value === BindValues.query) {
    return form.value.searchQueries;
  }

  return categoryTreeItems.value;
});

function onUpdateCategoryTreeItems(treeIds: TreeItem[]) {
  form.value.categoryIds = treeIds.map((item) => item.id as string);

  fetchCategoriesByIds(form.value.categoryIds);
}

async function fetchCategoriesByIds(ids: string[]) {
  if (!ids.length) {
    return;
  }

  const promises = ids.map((item) => {
    return api.category.category.findById(item);
  });

  const items = await Promise.all(promises);

  categoryTreeItems.value = items.map((item) => item.data as TreeItem);
}

async function fetchProductsByIds(ids: string[]) {
  if (!ids.length) {
    return;
  }

  const { data } = await api.product.product.getByIds(ids);

  productItems.value = data;
}

function onDelete({ type, id }: { type: BindValues, id: string | number }) {
  if (type === BindValues.categories) {
    const formIndex = form.value.categoryIds.findIndex((item) => item === id);
    const categoryTreeIndex = categoryTreeItems.value.findIndex((item) => item.id === id);

    form.value.categoryIds.splice(formIndex, 1);
    categoryTreeItems.value.splice(categoryTreeIndex, 1);
  }

  if (type === BindValues.products) {
    const formIndex = form.value.productIds.findIndex((item) => item === id);
    const categoryTreeIndex = productItems.value.findIndex((item) => item.id === id);

    form.value.productIds.splice(formIndex, 1);
    productItems.value.splice(categoryTreeIndex, 1);
  }

  if (type === BindValues.query) {
    form.value.searchQueries.splice(id as number, 1);
  }
}

function onUpdate({ type, items }: { type: BindValues, items: any }) {
  if (type === BindValues.query) {
    form.value.searchQueries = [...items];
  }
}

function onCancel() {
  setEditedData(form.value);

  if (isEdited.value) {
    isCancelModalVisible.value = true;
  } else {
    router.back();
  }
}

function goBack() {
  router.back();
}

function onSelectLocale() {
  form.value.slots = '';
}

async function onSelectFile(files: File[], type: BannerTypeUrls) {
  isLoadingFiles.value[type] = true;

  const res = await multimedia.uploadСonversionImage(files[0], {
    L: {
      extension: 'webp',
      height: slotImageSize.value?.height,
      width: slotImageSize.value?.width,
    },
  });

  if (res?.formatted) {
    form.value[type] = {
      name: res.name,
      links: res.formatted,
    };
  }

  isLoadingFiles.value[type] = false;
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.banners-item.toastCreated');
  let errorToastText = translate('page.banners-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;
    const searchQueries = form.value.searchQueries.filter((item) => item);

    if (id !== CREATE_MODE) {
      successToastText = translate('page.banners-item.toastUpdated');
      errorToastText = translate('page.banners-item.toastErrorUpdated');

      await api.cms.banners.updateBanner(String(id), {
        ...form.value,
        searchQueries,
        locales: [form.value.locales],
        slots: [form.value.slots],
      });
    } else {
      await api.cms.banners.createBanner({
        ...form.value,
        searchQueries,
        locales: [form.value.locales],
        slots: [form.value.slots],
      });
    }

    toastStore.addToast({ title: successToastText });

    goBack();
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  } finally {
    isLoading.value = false;
  }
}

async function fetchSlots() {
  try {
    isLoadingSlots.value = true;

    const { data } = await api.cms.bannerSlots.getAllBannerSlots({
      page: 1,
      size: 1000,
    });

    slots.value = data.items.reduce((acc, item) => {
      item.locales?.forEach((locale) => {
        if (!acc[`${locale.baseStoreId} - ${locale.countryId}`]) {
          acc[`${locale.baseStoreId} - ${locale.countryId}`] = [];
        }

        acc[`${locale.baseStoreId} - ${locale.countryId}`].push({
          label: item.name as string,
          value: item.code as string,
          data: item,
        });
      });

      return acc;
    }, {} as Record<string, FormSelectOption[]>);
  } catch (error) {
    // TODO: обработать логирование ошибки
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoadingSlots.value = false;
  }
}

onMounted(async () => {
  fetchLocaleOptions(composableParams);
  fetchSlots();

  const { id } = route.params;

  if (id !== CREATE_MODE) {
    isLoading.value = true;
    const { data } = await api.cms.banners.getBannerById(String(id));

    // @ts-ignore
    form.value = {
      ...data,
      categoryIds: data.categoryIds ?? [],
      productIds: data.productIds ?? [],
      searchQueries: data.searchQueries ?? [],
      locales: data.locales?.[0] ?? {},
      slots: data.slots?.[0] ?? '',
    };

    if (!data.desktopBannerUrl?.links) {
      form.value.desktopBannerUrl = {};
    }

    if (!data.tabletBannerUrl?.links) {
      form.value.tabletBannerUrl = {};
    }

    if (!data.mobileBannerUrl?.links) {
      form.value.mobileBannerUrl = {};
    }

    await Promise.all([
      fetchCategoriesByIds(form.value.categoryIds),
      fetchProductsByIds(form.value.productIds),
    ]);

    isLoading.value = false;
  }

  setEditedData(form.value);
});

</script>

<style scoped lang="scss">
.banners-item {
  &__island {
    padding: 20px 24px;
    background-color: color('white');
    border-radius: 12px;
    margin-bottom: 20px;
  }

  &__columns {
    display: grid;
    gap: 64px;
    grid-template-columns: 1fr 1fr;
  }

  &__item {
    margin-bottom: 24px;
  }

  &__title {
    @include fontBold20;
  }

  &__bind-by {
    display: flex;
    gap: 72px;
    margin: 24px 0;
    border-bottom: 1px solid color('gray-30');
    padding-bottom: 24px;
  }

  &__select {
    width: 520px;
  }

  &__sub-title {
    @include fontSemi18;
  }

  &__bind-container {
    display: flex;
    align-items: center;
    gap: 24px;
  }

  &__row {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
    align-items: flex-end;
  }
}
</style>
