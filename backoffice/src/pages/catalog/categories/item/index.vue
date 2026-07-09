<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    :name="isEdit ? form.name : ''"
    @save="saveClicked"
    @cancel="cancelClicked"
  >
    <div :class="b()">
      <div :class="b('inputs-block')">
        <formInput
          v-if="form.id"
          v-model:value="form.id"
          :placeholder="$t('ui.input.placeholder2')"
          tooltip-text="1"
          :label="$t('page.catalog-categories-add.id')"
          readonly
          disabled
        />

        <formInput
          v-model:value="form.name"
          :placeholder="$t('ui.input.placeholder2')"
          tooltip-text="1"
          :label="$t('page.catalog-categories-add.name')"
          :rules="rules.name"
          data-selenium-id="name"
          :error-message="errorMessages['name']"
          @blur="validationTouch('name')"
        />

        <formInput
          v-model:value="form.decName"
          :placeholder="$t('ui.input.placeholder2')"
          tooltip-text="1"
          :label="$t('page.catalog-categories-add.decName')"
          data-selenium-id="decName"
          :error-message="errorMessages['decName']"
          @blur="validationTouch('decName')"
        />

        <formInput
          v-model:value="form.url"
          :placeholder="$t('ui.input.placeholder2')"
          tooltip-text="1"
          :label="$t('page.catalog-categories-add.url')"
          :rules="rules.url"
          data-selenium-id="url"
          :error-message="errorMessages['url']"
          @blur="validationTouch('url')"
        />

        <div>
          <formEditor
            v-model:value="form.seoText"
            tooltip-text="1"
            data-selenium-id="seoText"
            :label="$t('page.catalog-categories-add.seoText')" />
          <div>
            <p :class="b('additional-field-info')">
              @region - {{ $t('page.catalog-categories-add.region') }}
            </p>
            <p :class="b('additional-field-info')">
              @decReg - {{ $t('page.catalog-categories-add.regions') }}
            </p>
            <p :class="b('additional-field-info')">
              @categoryTitle - {{ $t('page.catalog-categories-add.categoryTitle') }}
            </p>
            <p :class="b('additional-field-info')">
              @decCatTitle - {{ $t('page.catalog-categories-add.decCategoryTitle') }}
            </p>
          </div>
        </div>

        <formInput
          v-model:value="form.seoH1"
          :placeholder="$t('ui.input.placeholder')"
          tooltip-text="1"
          :label="$t('page.catalog-categories-add.titleH1')"
          data-selenium-id="decName"
        />

        <formSelect
          v-model:value="form.targetLink"
          tooltip-text="1"
          data-selenium-id="target"
          :label="$t('page.catalog-categories-add.target')"
          :options="targetOptions"
          :searchable="false"
        />

        <formSelect
          v-model:value="form.rootId"
          tooltip-text="1"
          :label="$t('page.catalog-categories-add.treeCategories')"
          :options="rootCategories"
          :rules="rules.rootId"
          data-selenium-id="root-category"
          :error-message="errorMessages['rootId']"
          @blur="validationTouch('rootId')"
          @change="onChangeRootCategory"
          :disabled="isEdit"
        />

        <div>
          <div v-if="!parentName" :class="b('add-tree-row')">
            <formLabel :label="$t('page.catalog-categories-add.parentCategory')" tooltip-text="1" />
            <formButton
              :view="FormButtonViews.secondary"
              data-selenium-id="add-parent-btn"
              @click="isOpenParentModal = true"
            >
              {{ $t('page.catalog-categories-add.add') }}
            </formButton>
          </div>

          <div v-else>
            <formInput
              :label="$t('page.catalog-categories-add.parentCategory')"
              :value="parentName"
              :can-clear="false"
              tooltip-text="1"
              readonly
            >
              <template #inner>
                <uiIcon
                  :class="b('edit-icon')"
                  name="pencil"
                  data-selenium-id="change-parent-btn"
                  :size="24"
                  @click="isOpenParentModal = true"
                />

                <uiIcon
                  name="cross"
                  :class="b('cross-icon')"
                  @click="clearParent"
                />
              </template>
            </formInput>
          </div>
        </div>

        <formSelect
          v-model:value="form.pageType"
          tooltip-text="1"
          :label="$t('page.catalog-categories-add.pageType')"
          :options="pageTypeOptions"
          :rules="rules.pageType"
          data-selenium-id="page-type"
          :error-message="errorMessages['pageType']"
          @blur="validationTouch('pageType')"
        />

        <template v-if="form.pageType === CategoryPageTypes.productsPage">
          <formSelect
            v-model:value="form.attributeGroups"
            :options="attributeGroupOptions"
            tooltip-text="1"
            data-selenium-id="attribute-groups"
            :label="$t('page.catalog-categories-add.attributeGroups')"
            is-multiple
            :is-loading="isLoadingAttributeGroups"
          />

          <addProductsForm v-model:values="categoryProductIds" />
        </template>

        <template v-if="form.pageType === CategoryPageTypes.breedingPage">
          <formEditor
            v-model:value="form.pageInfo"
            tooltip-text="1"
            data-selenium-id="page-info"
            :label="$t('page.catalog-categories-add.pageInfo')" />
        </template>
      </div>

      <!-- Правая часть-->
      <div>
        <formSwitcher
          :class="b('activity-switcher')"
          v-model:value="form.active"
          data-selenium-id="active"
          tooltip-text="1"
          :label="$t('page.catalog-categories-add.activity')"
        />

        <formSwitcher
          :class="b('activity-switcher')"
          v-model:value="form.onlyAuthorizedUsers"
          data-selenium-id="onlyAuthorizedUsers"
          tooltip-text="1"
          :label="$t('page.catalog-categories-add.forAuthorized')"
        />

        <div :class="b('upload-icon')">
          <formUploadFile
            v-model:value="form.icon"
            accept="image/*"
            :view="FormUploadFileViews.secondary"
            tooltip-text="1"
            :groups="iconGroups"
            :is-image-file="true"
            data-selenium-id="icon"
            :is-loading="isLoadingIcon"
            :label="$t('page.catalog-categories-add.icon')"
            @select-files="onSelectIconFile"
            @select-from-library="onSelectIconFileFromLibrary"
          />
        </div>

        <div :class="b('mt-24')">
          <formUploadFile
            v-model:value="form.banner"
            accept="image/*"
            data-selenium-id="banner"
            :is-image-file="true"
            tooltip-text="1"
            :groups="bannerGroups"
            :is-loading="isLoadingBanner"
            :label="$t('page.catalog-categories-add.banner')"
            @select-files="onSelectBannerFile"
            @select-from-library="onSelectBannerFileFromLibrary"
          />
        </div>

        <!--        <formSelect-->
        <!--          :class="b('mt-24')"-->
        <!--          v-model:value="form.font"-->
        <!--          tooltip-text="1"-->
        <!--          :label="$t('page.catalog-categories-add.font')"-->
        <!--        />-->

        <!--        <formSelect-->
        <!--          :class="b('mt-24')"-->
        <!--          v-model:value="form.fontHover"-->
        <!--          tooltip-text="1"-->
        <!--          :label="$t('page.catalog-categories-add.fontHover')"-->
        <!--        />-->
      </div>
    </div>

    <selectParentModal
      v-if="isOpenParentModal"
      v-model:visible="isOpenParentModal"
      :items="childCategories"
      :exclude-id="form.id"
      :selected-value="form.parentId"
      @select="onParentSelected"
    />
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import pick from 'lodash/pick';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { formLabel } from '@/components/form/label';
import { formButton } from '@/components/form/button';
import { uiIcon } from '@/components/ui/icon';
import api from '@/api';
import { selectParentModal } from '@/pages/catalog/categories/item/select-parent-modal';
import { CategoryPageForm, CategoryPageTypes } from '@/pages/catalog/categories/item/model.ts';
import { addProductsForm } from '@/pages/shared/add-products-form';
import { formSwitcher } from '@/components/form/switcher';
import { formEditor } from '@/components/form/editor';
import { formUploadFile } from '@/components/form/upload-file';
import { ChooseFromLibraryParams, FormUploadFileViews } from '@/components/form/upload-file/model.ts';
import { fetchRootCategories } from '@/pages/catalog/categories/shared/data.ts';
import { FormSelectOption } from '@/components/form/select/model.ts';
import { CategoryCreateRequest, CategoryDto, CategoryShortDto, CategoryUpdateRequest } from '@/api/generated/category';
import { useStatusToastStore } from '@/features/base/status-toast';
import { useMultimedia } from '@/composables/multimedia';
import { MultimediaFormatted, MultimediaGroup } from '@/composables/multimedia/model.ts';
import { useAttributeGroupOptions } from '@/composables/sync-data-options/useAttributeGroupOptions.ts';
import { LocaleDto } from '@/api/generated/product';
import { FormUploadTypeGroupsItem } from '@/components/form/upload-type/model';

const { b } = useStyle('catalog-item-page');

const route = useRoute();
const router = useRouter();
const toastStore = useStatusToastStore();
const multimedia = useMultimedia();
const { isLoadingAttributeGroups, attributeGroupOptions, fetchAttributeGroupOptions } = useAttributeGroupOptions();

const form = reactive<CategoryPageForm>({
  id: '',
  name: '',
  decName: '',
  url: '',
  targetLink: 'SELF',
  parentId: '',
  rootId: '',
  pageType: undefined,
  active: true,
  onlyAuthorizedUsers: false,
  pageInfo: '',
  icon: undefined,
  banner: undefined,
  seoH1: '',
  // то что снизу должно будет замениться потом на нормальные поля - когда они появтся на бекенде
  attributeGroups: [],
  font: '',
  fontHover: '',
  seoText: '',
});

const rules = {
  name: ['required'],
  url: ['required', 'urlPath'],
  rootId: ['required'],
  pageType: ['required'],
};

const targetOptions = [
  { label: translate('page.catalog-categories-add.newWindow'), value: 'BLANK' },
  { label: translate('page.catalog-categories-add.thisWindow'), value: 'SELF' },
];

const pageTypeOptions = [
  { label: translate('page.catalog-categories-add.productsPage'), value: CategoryPageTypes.productsPage },
  { label: translate('page.catalog-categories-add.breedingPage'), value: CategoryPageTypes.breedingPage },
];

const isLoading = ref(false);
const isOpenParentModal = ref(false);
const rootCategories = ref<Array<FormSelectOption>>([]);
const childCategories = ref<Array<CategoryShortDto>>([]);
const allCategories = ref<Array<CategoryShortDto>>([]);
const categoryProductIds = ref<Array<string>>([]);

// @ts-ignore
const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const parentName = computed(() => {
  if (!form.parentId || form.parentId === form.rootId) {
    return '';
  }

  const item = allCategories.value.find((item) => item.id === form.parentId);

  return item ? item.name : form.parentId;
});

const bannerGroups:FormUploadTypeGroupsItem[] = [
  {
    label: translate('ui.upload-type.image'),
    value: MultimediaGroup.catalogImage,
  },
];

const iconGroups:FormUploadTypeGroupsItem[] = [
  {
    label: translate('ui.upload-type.image'),
    value: MultimediaGroup.catalogIcon,
  },
];

onMounted(async () => {
  isLoading.value = true;
  rootCategories.value = await fetchRootCategories() as Array<FormSelectOption>;

  await fetchAttributeGroupOptions();

  const fetchChild = async () => {
    const { parentId } = route.query;
    await fetchChildCategories(form.rootId, false);

    if (parentId && childCategories.value.length) {
      form.parentId = parentId as string;
    }
  };

  // предвыберем root категорию
  if (!isEdit.value && route.query.rootId) {
    const { rootId } = route.query;
    const cat = rootCategories.value.find((item) => item.value === rootId);

    if (cat) {
      form.rootId = rootId as string;
      await fetchChild();
    }
  }

  if (isEdit.value) {
    const { data } = await api.category.category.findById(route.params.id as string);

    Object.assign(form, data);

    if (form.rootId) {
      await fetchChild();
    }

    if (data.id) {
      await getCategoryAttributes(data.id);
      await getCategoryProducts(data.id);
    }
  }

  // api.multimedia.group.getAllGroups();

  isLoading.value = false;
});

async function fetchChildCategories(parentId: string, showLoader = true) {
  try {
    if (showLoader) {
      isLoading.value = true;
    }

    const res = await api.category.categorySearch.getFlatTree(parentId);

    // @ts-ignore
    allCategories.value = res.data.items;
    // @ts-ignore
    childCategories.value = res.data.items?.filter((item) => item.id !== parentId);
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoading.value = false;
  }
}

function onChangeRootCategory() {
  childCategories.value = [];
  form.parentId = '';

  if (form.rootId) {
    fetchChildCategories(form.rootId);
  }
}

function clearParent() {
  form.parentId = '';
}

async function saveClicked() {
  if (!touchForm()) {
    return;
  }

  const parentId = form.parentId || form.rootId;

  let successToastText = translate('page.catalog-categories-add.toastCreated');
  let errorToastText = translate('page.catalog-categories-add.toastErrorCreated');
  let categoryId;
  let categoryServerData: CategoryDto;

  try {
    isLoading.value = true;
    const fields = [
      'name',
      'decName',
      'url',
      'pageType',
      'pageInfo',
      'targetLink',
      'active',
      'parentId',
      'onlyAuthorizedUsers',
      'icon',
      'banner',
      'seoText',
      'seoH1',
    ];

    if (isEdit.value) {
      successToastText = translate('page.catalog-categories-add.toastUpdated');
      errorToastText = translate('page.catalog-categories-add.toastErrorUpdated');

      const categoryData: CategoryUpdateRequest = pick(form, fields) as CategoryUpdateRequest;

      const { data } = await api.category.category.update(form.id, { ...categoryData, parentId });

      categoryId = data.id;
      categoryServerData = data;
    } else {
      const categoryData: CategoryCreateRequest = pick(form, fields) as CategoryCreateRequest;

      const { data } = await api.category.category.create(parentId, categoryData);

      categoryId = data.id;
      categoryServerData = data;
    }

    if (categoryId) {
      await saveCategoryAttributes(categoryId);
    }

    if (categoryServerData && categoryServerData.id) {
      await api.product.product.bindCategory({
        category: {
          id: categoryServerData.id,
          name: (categoryServerData.name || '') as string,
          url: (categoryServerData.url || '') as string,
          locale: categoryServerData.locale as LocaleDto,
        },
        productIds: (categoryProductIds.value || []) as unknown as Set<string>,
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

function onParentSelected(parentId: string) {
  form.parentId = parentId;
}

const isLoadingIcon = ref(false);
async function onSelectIconFile(files: Array<File>) {
  isLoadingIcon.value = true;
  const res = await multimedia.upload(files[0], MultimediaGroup.catalogIcon);
  isLoadingIcon.value = false;

  if (res?.formatted) {
    form.icon = res?.formatted as MultimediaFormatted;
  }
}

function onSelectIconFileFromLibrary({ files }: ChooseFromLibraryParams) {
  const file = files[0];

  if (file && file.formatted) {
    form.icon = file?.formatted as MultimediaFormatted;
  }
}

const isLoadingBanner = ref(false);
async function onSelectBannerFile(files: Array<File>) {
  isLoadingBanner.value = true;
  const res = await multimedia.upload(files[0], MultimediaGroup.catalogImage);
  isLoadingBanner.value = false;

  if (res?.formatted) {
    form.banner = res?.formatted as MultimediaFormatted;
  }
}

function onSelectBannerFileFromLibrary({ files }: ChooseFromLibraryParams) {
  const file = files[0];

  if (file && file.formatted) {
    form.banner = file?.formatted as MultimediaFormatted;
  }
}

async function getCategoryAttributes(categoryId: string) {
  try {
    const { data } = await api.product.categoryAttributeGroup.findById4(categoryId, { skipErrors: true });
    form.attributeGroups = data.attributeGroupIds || [];
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  }
}

async function getCategoryProducts(categoryId: string) {
  try {
    const { data } = await api.product.product.getProductIdsByCategoryId(categoryId, { skipErrors: true });
    categoryProductIds.value = data || [];
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  }
}

async function saveCategoryAttributes(categoryId: string) {
  await api.product.categoryAttributeGroup.saveOrUpdate({
    categoryId,
    attributeGroupIds: form.attributeGroups || [],
  });
}
</script>

<style scoped lang="scss">
.catalog-item-page {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-column-gap: 64px;

  &__inputs-block {
    display: flex;
    flex-direction: column;
    grid-row-gap: 24px;
  }

  &__add-tree-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    grid-column-gap: 16px;
  }

  &__edit-icon {
    color: color(primary-blue);
    position: absolute;
    top: 50%;
    right: 42px;
    transform: translateY(-50%);
    transition: color 0.25s;

    @include hover {
      cursor: pointer;
      color: color(primary-black);
    }
  }

  &__cross-icon {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    color: color(secondary-gray-4);
    transition: color 0.25s;
    cursor: pointer;

    @include hover {
      color: color(primary-black);
    }
  }

  &__activity-switcher {
    margin-top: 26px;
  }

  &__upload-icon {
    margin-top: 42px;
  }

  &__mt-24 {
    margin-top: 24px;
  }

  &__additional-field-info {
    @include fontSemi12;
    color: color(secondary-gray-4);
    margin: 0;
  }
}
</style>
