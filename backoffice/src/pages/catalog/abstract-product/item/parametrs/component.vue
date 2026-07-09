<template>
  <div :class="b()">
    <formInput
      v-model:value="form.id"
      :class="b('item')"
      tooltip-text="1"
      :label="$t('page.abstract-product-item.id')"
      :placeholder="$t('page.abstract-product-item.idPlaceholder')"
      disabled
    />

    <formInput
      v-model:value="form.name"
      :class="b('item')"
      tooltip-text="1"
      :label="$t('page.abstract-product-item.name')"
      :placeholder="$t('page.abstract-product-item.namePlaceholder')"
      :error-message="errorMessages['name']"
      :rules="rules.name"
      @blur="abstractProductItemStore.validationTouch('name')"
    />

    <formInput
      v-model:value="form.url"
      :class="b('item')"
      tooltip-text="1"
      :label="$t('page.abstract-product-item.url')"
      :placeholder="$t('page.abstract-product-item.textPlaceholder')"
      :error-message="errorMessages['url']"
      :rules="rules.url"
      @blur="abstractProductItemStore.validationTouch('url')"
    />

    <formLabel
      :label="$t('page.abstract-product-item.products')"
      tooltip-text="1"
      :class="b('label')"
      :is-required="true"
    />
    <multiAdd
      v-model:values="form.productIds"
      :button-text="$t('page.abstract-product-item.addProduct')"
      :class="b('item')"
      without-sort
      @click-add="onClickAdd"
    >
      <template #default="{ index }">
        <formSelect
          v-model:value="form.productIds[index]"
          tooltip-text="1"
          :async-options-composable="useProductRootOptions"
          :exclude-values="getExcludeOptions(index)"
          :error-message="errorMessages['productIds']"
          @blur="abstractProductItemStore.validationTouch('productIds')"
        />
      </template>
    </multiAdd>

    <template
      v-if="isEmptyProducts"
    >
      <formLabel
        :label="$t('page.abstract-product-item.attributesTitle')"
        :class="b('label')"
        :is-required="true"
      />

      <div :class="b('sub-title')">
        {{ $t('page.abstract-product-item.attributesSubtitle') }}
      </div>

      <formInput
        v-model:value="search"
        :class="b('item')"
        placeholder="Поиск по атрибутам"
        icon="search"
      />

      <formSortable
        :value="sortedAttributes"
        grid-template="1fr 44px"
        :class="b('sortable')"
        :can-dag-on-all-row="true"
        @update:value="onUpdateSort"
      >
        <template #body="{ row }">
          <formCheckbox
            :label="row.name"
            :value="isChecked(row.id)"
            @update:value="onUpdate(row.id)"
          />
        </template>
      </formSortable>
    </template>

  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { formCheckbox } from '@/components/form/checkbox';
import { useStyle } from '@/utils/style.ts';
import { useProductRootOptions } from '@/composables/async-data-options/useProductRootOptions';
import { multiAdd } from '@/pages/catalog/shared/multi-add';
import { formLabel } from '@/components/form/label';
import { useAbstractProductItemStore } from '@/pages/catalog/abstract-product/item/store';
import api from '@/api';
import { BaseAttributeDto } from '@/api/generated/product/models';
import { formSortable } from '@/components/form/sortable';

const { b } = useStyle('abstract-product-parametrs');

const abstractProductItemStore = useAbstractProductItemStore();
const { form, rules, errorMessages } = storeToRefs(abstractProductItemStore);

const attributes = ref<BaseAttributeDto[]>([]);
const search = ref('');

const isEmptyProducts = computed(() => {
  return form.value.productIds.filter((item: string) => item).length;
});

const sortedAttributes = computed(() => {
  return attributes.value.filter((item) => item.name?.toLowerCase()?.includes(search.value.toLowerCase()));
});

function onClickAdd() {
  form.value.productIds.push('');
}

function getExcludeOptions(index: number) {
  return form.value.productIds.filter((_: string, i: number) => i !== index);
}

async function fetchAttributes() {
  const { data } = await api.product.attribute.search({
    page: 1,
    size: 1000,
    useForProductUnion: true,
  });

  attributes.value = data.items;
}

function isChecked(id: string) {
  return form.value.attributeIds.includes(id);
}

function onUpdate(id: string) {
  const index = form.value.attributeIds.findIndex((item: string) => item === id);

  if (index === -1) {
    form.value.attributeIds.push(id);
  } else {
    form.value.attributeIds.splice(index, 1);
  }
}

function onUpdateSort(values: BaseAttributeDto[]) {
  const attributeIds = values.filter((item) => form.value.attributeIds.includes(item.id)).map((item) => item.id);

  form.value.attributeIds = attributeIds;
}

onMounted(() => {
  fetchAttributes();
});

</script>

<style scoped lang="scss">
.abstract-product-parametrs {
  margin-top: 24px;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.07);
  background-color: color('white');

  &__title {
    margin-bottom: 8px;
  }

  &__sub-title {
    @include font12;

    color: color('secondary-gray-4');
    margin-bottom: 16px;
  }

  &__item {
    max-width: 640px;
    margin-bottom: 24px;
  }

  &__label {
    margin-bottom: 4px;
  }

  &__sortable {
    max-width: 640px;
  }
}
</style>
