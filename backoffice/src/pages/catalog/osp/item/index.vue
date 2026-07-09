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
          :error-message="errorMessages['name']"
          @blur="validationTouch('name')"
        />

        <formInput
          v-model:value="form.url"
          :placeholder="$t('ui.input.placeholder2')"
          tooltip-text="1"
          :label="$t('page.catalog-categories-add.url')"
          :rules="rules.url"
          :error-message="errorMessages['url']"
          @blur="validationTouch('url'); stopTransliterate()"
        />

        <div>
          <div v-if="!parentName" :class="b('add-tree-row')">
            <formLabel :label="$t('page.osp-item.parentCategory')" tooltip-text="1" />
            <formButton :view="FormButtonViews.secondary" @click="isOpenParentModal = true">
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
                  :size="24"
                  @click="isOpenParentModal = true"
                />
              </template>
            </formInput>
          </div>
        </div>

        <addProductsForm
          product-key="rootId"
          v-model:values="form.productRootIds" />
      </div>
    </div>

    <selectParentModal
      v-if="isOpenParentModal"
      v-model:visible="isOpenParentModal"
      :items="childGroups"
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
import { useStatusToastStore } from '@/features/base/status-toast';
import { UnionProductDto, UnionProductRequest } from '@/api/generated/product';
import { initVuelidate } from '@/utils/validations';
import { useStyle } from '@/utils/style.ts';
import { formInput } from '@/components/form/input';
import { useTransliterate } from '@/composables/use-transliterate';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { formLabel } from '@/components/form/label';
import { formButton } from '@/components/form/button';
import { uiIcon } from '@/components/ui/icon';
import { addProductsForm } from '@/pages/shared/add-products-form';
import { selectParentModal } from '@/pages/catalog/osp/item/select-parent-modal';
import api from '@/api';

const { b } = useStyle('osp-item-page');

const route = useRoute();
const router = useRouter();
const toastStore = useStatusToastStore();

const isLoading = ref(false);
const isOpenParentModal = ref(false);
const allGroups = ref<Array<UnionProductDto>>([]);
const childGroups = ref<Array<UnionProductDto>>([]);

const initForm = (data: Partial<UnionProductRequest> = {}) => {
  const initialData = {
    id: '',
    name: '',
    url: '',
    parentId: '',
    productRootIds: [],
  };

  return {
    ...initialData,
    ...pick(data, Object.keys(initialData)),
  };
};

const form = reactive<UnionProductRequest & {id: string}>(initForm());

const rules = {
  name: ['required'],
  url: ['required', 'urlPath'],
};

const { stopTransliterate } = useTransliterate(form, 'name', ['url']);

// @ts-ignore
const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const parentName = computed(() => {
  if (!form.parentId) {
    return '';
  }

  const item = allGroups.value.find((item) => item.id === form.parentId);

  return item ? item.name : form.parentId;
});

onMounted(async () => {
  isLoading.value = true;

  // предвыберем root категорию
  if (!isEdit.value && route.query.parentId) {
    form.parentId = route.query.parentId as string;
  }

  if (isEdit.value) {
    try {
      isLoading.value = true;

      await fetchChildCategories(false);

      const { id } = route.params;
      const { data } = await api.product.union.findById1(String(id));
      stopTransliterate();

      Object.assign(form, initForm({
        ...data,
        parentId: data.parent?.id || '',
        productRootIds: (data.products || []).map((product) => product.rootId),
      }));
    } catch (error) {
      // eslint-disable-next-line
      console.log(error);
    } finally {
      isLoading.value = false;
    }
  }

  isLoading.value = false;
});

async function fetchChildCategories(showLoader = true) {
  try {
    if (showLoader) {
      isLoading.value = true;
    }

    const res = await api.product.union.findAll({
      page: 1,
      size: 2000,
    });

    const parentId = isEdit.value ? route.params.id : null;

    allGroups.value = res.data.items;

    // @ts-ignore
    childGroups.value = res.data.items?.filter((item) => {
      return parentId ? item.id !== parentId : true;
    });
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoading.value = false;
  }
}

function onParentSelected(parentId: string) {
  form.parentId = parentId;
}

async function saveClicked() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.osp-item.toastCreated');
  let errorToastText = translate('page.osp-item.toastErrorCreated');

  try {
    isLoading.value = true;

    if (isEdit.value) {
      const { id } = route.params;
      successToastText = translate('page.osp-item.toastUpdated');
      errorToastText = translate('page.osp-item.toastErrorUpdated');

      await api.product.union.update1(id as string, formData());
    } else {
      await api.product.union.create1(formData());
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

function formData(): UnionProductRequest {
  const data: UnionProductRequest = {
    ...form,
  };

  if (!form.parentId) {
    delete data.parentId;
  }

  return data;
}
</script>

<style scoped lang="scss">
.osp-item-page {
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
    right: 12px;
    transform: translateY(-50%);
    transition: color 0.25s;

    @include hover {
      cursor: pointer;
      color: color(primary-black);
    }
  }
}
</style>
