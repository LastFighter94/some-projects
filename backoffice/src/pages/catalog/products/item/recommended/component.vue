<template>
  <div :class="b()">
    <formLabel
      tooltip-text="1"
      :label="$t('page.catalog-products-add.recommended.label')"
      :size="FormLabelSize.medium"
    />

    <formButton
      :view="FormButtonViews.secondary"
      icon="plus"
      :class="b('button-create')"
      :disabled="productStore.isFormDisabled"
      @click="onClickAdd"
    >
      {{ $t('page.catalog-products-add.recommended.create') }}
    </formButton>

    <div :class="b('form')">
      <div
        :class="b('form-item')"
        v-for="(_, i) in linkTemps"
        :key="i"
      >
        <formSelect
          v-model:value="linkTemps[i].linkTypeId"
          :label="$t('page.catalog-products-add.recommended.choose')"
          tooltip-text="1"
          :is-loading="isLoadingLinkTypes"
          :disabled="productStore.isFormDisabled"
          :options="linkTypeOptions"
        />

        <formSelect
          v-model:value="linkTemps[i].linkedProductId"
          :label="$t('page.catalog-products-add.recommended.product')"
          tooltip-text="1"
          :disabled="productStore.isFormDisabled"
          :async-options-composable="useProductOptions"
        />

        <formInput
          v-model:value="linkTemps[i].linkedProductId"
          :label="$t('page.catalog-products-add.recommended.productId')"
          tooltip-text="1"
          disabled
        />

        <formInput
          v-model:value="linkTemps[i].sortIndex"
          :label="$t('page.catalog-products-add.recommended.sortIndex')"
          :placeholder="$t('ui.input.placeholder2')"
          tooltip-text="1"
        />

        <uiIcon
          v-if="!productStore.isFormDisabled"
          :class="b('delete')"
          name="delete"
          @click="onClickDelete(i)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useRoute } from 'vue-router';
import { useStyle } from '@/utils/style.ts';
import { formLabel } from '@/components/form/label';
import { uiIcon } from '@/components/ui/icon';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model';
import { FormLabelSize } from '@/components/form/label/model';
import { useProductOptions } from '@/composables/async-data-options/useProductOptions';
import { useRecommendedStore } from '@/pages/catalog/products/item/store/recommended';
import { useProductItemStore } from '@/pages/catalog/products/item/store';
import { useLinkTypeOptions } from '@/composables/sync-data-options/useLinkTypeOptions.ts';

const { b } = useStyle('recommended-products');

const recommendedStore = useRecommendedStore();
const productStore = useProductItemStore();
const route = useRoute();

const { linkTemps } = storeToRefs(recommendedStore);

const { isLoadingLinkTypes, linkTypeOptions, fetchLinkTypeOptions } = useLinkTypeOptions();

onMounted(() => {
  fetchLinkTypeOptions();
});

function onClickAdd() {
  linkTemps.value.push({
    productId: route.params.id as string,
    linkedProductId: '',
    linkTypeId: '',
    sortIndex: 0,
  });
}

function onClickDelete(i: number) {
  linkTemps.value.splice(i, 1);
}
</script>

<style scoped lang="scss">
.recommended-products {
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 0 16px 0 rgba(0, 0, 0, 0.07);
  background-color: color('white');

  &__button-create {
    margin-top: 24px;
  }

  &__form {
    margin-top: 24px;
  }

  &__form-item {
    display: grid;
    grid-template-columns: 250px 1.3fr 0.8fr 0.5fr 36px;
    gap: 8px;
    padding-bottom: 24px;

    &:not(:last-child) {
      border-bottom: 1px solid color('secondary-gray-2');
      margin-bottom: 24px;
    }
  }

  &__delete {
    cursor: pointer;
    color: color('primary-blue');
    align-self: flex-end;
    padding: 15px 8px;
  }
}
</style>
