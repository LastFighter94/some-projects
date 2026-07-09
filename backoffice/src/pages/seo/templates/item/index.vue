<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    without-background
    @save="onSave"
    @cancel="cancelClicked"
  >
    <div :class="b('island', { 'mb-32': true })">
      <div :class="b('row')">
        <addCategoriesForm
          v-model:values="selectedCategory"
          single-choose
          @update:values="onUpdateCategory"
        />

        <formSwitcher
          v-model:value="form.active"
          :label="$t('page.templates-item.activity')"
          tooltip-text="1"
        />
      </div>
    </div>

    <div :class="b('island')">
      <div :class="b('title')">{{ $t('page.templates-item.attributes') }}</div>
      <template
        v-for="item in gruppedFilterAttirbutes"
        :key="item.id"
      >
        <formCheckbox
          :value="isVisible(item.id as string)"
          @update:value="toggleCheckbox(item)"
          :label="item.filterName"
          :class="b('checkbox')"
        />
      </template>

      <uiCollapse
        v-for="(item) of selectedFilterAttributes"
        :key="item.id"
        :label="item.name"
        :view="UiCollapseView.tertiary"
        :class="b('collapse')"
        force-show
      >
        <div :class="b('row')">
          <div :class="b('column')">
            <formTextarea
              v-model:value="item.h1"
              label="H1"
              :class="b('textarea')"
              tooltip-text="1"
            />

            <formTextarea
              v-model:value="item.title"
              label="Title"
              :class="b('textarea')"
              tooltip-text="1"
            />

            <formSelect
              v-model:value="item.seoFacetIds"
              label="Значение атрибута"
              tooltip-text="1"
              is-multiple
              :options="filterAttributesOptions[item.attributeId]"
              :error-message="customErrors[item.attributeId]"
              :rules="['required']"
              @change="touchCustomErrors"
            />
          </div>
          <div :class="b('column')">
            <formTextarea
              v-model:value="item.description"
              label="Description"
              :class="b('textarea')"
              tooltip-text="1"
            />
          </div>
        </div>
      </uiCollapse>
    </div>
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { formSelect } from '@/components/form/select';
import { formTextarea } from '@/components/form/textarea';
import { uiCollapse } from '@/components/ui/collapse';
import { UiCollapseView } from '@/components/ui/collapse/model';
import { formCheckbox } from '@/components/form/checkbox';
import { formSwitcher } from '@/components/form/switcher';
import { addCategoriesForm } from '@/pages/shared/add-categories-form';
import { TreeItem } from '@/pages/shared/add-categories-form/categories-modal/model';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import api from '@/api';
import { SeoFacetDto, BaseAttributeDto } from '@/api/generated/product';
import { useStatusToastStore } from '@/features/base/status-toast';
import { FormSelectOption } from '@/components/form/select/model';

const { b } = useStyle('seo-templates');

const toastStore = useStatusToastStore();

const route = useRoute();
const router = useRouter();

const form = ref({
  categoryId: '',
  active: true,
  attributes: [],
});

const selectedCategory = ref<TreeItem[]>([]);
const filterAttributes = ref<SeoFacetDto[]>([]);
const selectedFilterAttributes = ref<{[key: string]: any}>({});

const isLoading = ref(false);

const rules = {
  categoryId: ['required'],
};

const customErrors = ref<Record<string, string>>({});

const { isValidForm, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const gruppedFilterAttirbutes = computed(() => {
  const filtred = filterAttributes.value.reduce((acc, item) => {
    // @ts-ignore
    if (!acc[item.attribute?.id] as string) {
      // @ts-ignore
      acc[item.attribute.id] = item.attribute;
    }

    return acc;
  }, {} as {[key: string]: BaseAttributeDto});

  return Object.values(filtred);
});

const filterAttributesOptions = computed(() => {
  return filterAttributes.value.reduce((acc, item) => {
    if (!acc[item.attribute?.id as string]) {
      acc[item.attribute?.id as string] = [{
        label: item.seoFacet as string,
        value: item.id,
      }];
    } else {
      acc[item.attribute?.id as string].push({
        label: item.seoFacet as string,
        value: item.id,
      });
    }

    return acc;
  }, {} as {[key: string]: FormSelectOption[]});
});

function cancelClicked() {
  router.back();
}

function onUpdateCategory(category: any) {
  form.value.categoryId = category[0].id;
}

async function fetchFilterAttributes() {
  const { data: { items } } = await api.product.seoFacet.findAll3();

  filterAttributes.value = items;
}

function isVisible(id: string) {
  return Boolean(selectedFilterAttributes.value[id]);
}

function toggleCheckbox(item: any) {
  if (selectedFilterAttributes.value[item.id]) {
    delete selectedFilterAttributes.value[item.id];
  } else {
    selectedFilterAttributes.value[item.id] = {
      attributeId: item.id,
      name: item.filterName,
      h1: '',
      title: '',
      description: '',
      seoFacetIds: [],
    };
  }
}

function touchCustomErrors() {
  customErrors.value = {};

  Object.values(selectedFilterAttributes.value).forEach((item: any) => {
    if (!item.seoFacetIds.length) {
      customErrors.value[item.attributeId] = 'Обязательно для заполнения';
    }
  });
}

async function onSave() {
  touchCustomErrors();

  if (!touchForm() || Object.keys(customErrors.value).length) {
    return;
  }

  let successToastText = translate('page.templates-item.toastCreated');
  let errorToastText = translate('page.templates-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    const data = {
      categoryId: form.value.categoryId,
      active: form.value.active,
      attributes: Object.values(selectedFilterAttributes.value).map((item) => {
        return {
          attributeId: item.attributeId,
          h1: item.h1,
          title: item.title,
          description: item.description,
          seoFacetIds: item.seoFacetIds,
        };
      }),
    };

    if (id !== CREATE_MODE) {
      successToastText = translate('page.templates-item.toastUpdated');
      errorToastText = translate('page.templates-item.toastErrorUpdated');
    }

    await api.product.categorySeoFacet.createOrUpdate(data);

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

onMounted(async () => {
  const { id } = route.params;

  try {
    isLoading.value = true;

    fetchFilterAttributes();

    if (id !== CREATE_MODE) {
      const { data } = await api.product.categorySeoFacet.findByCategoryId(id as string);

      selectedCategory.value = [data.category as TreeItem];

      selectedFilterAttributes.value = data.attributes?.reduce((acc, item) => {
        acc[item.attribute?.id as string] = {
          attributeId: item.attribute?.id,
          name: item.attribute?.filterName,
          h1: item.h1,
          title: item.title,
          description: item.description,
          seoFacetIds: item.seoFacets?.map((item) => item.id),
        };

        return acc;
      }, {} as {[key: string]: any}) ?? {};

      form.value = {
        categoryId: data.category?.id as string,
        active: data.active as boolean,
        attributes: [],
      };
    }
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);
  } finally {
    isLoading.value = false;
  }
});

</script>

<style scoped lang="scss">
.seo-templates {
  &__input {
    margin-bottom: 24px;
    max-width: 640px;
  }

  &__island {
    padding: 24px;
    border-radius: 12px;
    background: color('white');

    &--mb-32 {
      margin-bottom: 32px;
    }
  }

  &__row {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  &__title {
    @include fontSemi18;

    margin-bottom: 22px;
  }

  &__checkbox {
    &:not(:last-child) {
      margin-bottom: 24px;
    }
  }

  &__collapse {
    margin-bottom: 24px;
  }

  &__row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 48px;
  }

  &__textarea {
    margin-bottom: 24px;
  }
}
</style>
