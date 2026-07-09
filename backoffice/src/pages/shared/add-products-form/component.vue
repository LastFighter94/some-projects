<template>
  <div>
    <div :class="b('add-tree-row')">
      <formLabel
        v-if="!withoutLabel"
        :label="$t('page.catalog-shared-products.products')"
        tooltip-text="1"
      />

      <div :class="b('header')">
        <formButton
          :style="`margin-left: ${buttonGap}`"
          :view="FormButtonViews.secondary"
          @click="isOpenModal = true"
        >
          {{ !values.length ? $t('page.catalog-shared-products.addProducts') : $t('page.catalog-shared-products.showProducts') }}
        </formButton>

        <formSwitcher
          v-if="withProtected"
          :label="$t('page.catalog-shared-products.protected')"
          :value="protected"
          @update:value="onUpdateProtected"
        />
      </div>

      <div
        v-if="values.length && view === AddProductsFormViews.primary"
        :class="b('count')"
      >
        {{ resultText }}
      </div>

      <addProductsTable
        v-if="values.length && view === AddProductsFormViews.secondary"
        :values="values"
        :table-with-delete="tableWithDelete"
        :class="b('table')"
        :with-protected="withProtected"
        :protected="protected"
        @update="onUpdateValues"
        @update:product-values="onUpdateProductValues"
      />
    </div>

    <addProductsModalForm
      v-if="isOpenModal"
      v-model:visible="isOpenModal"
      :product-key="productKey"
      :values="values"
      :single-choose="singleChoose"
      @update:values="onUpdateValues"
      @update:product-values="onUpdateProductValues"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, PropType, computed } from 'vue';
import { formLabel } from '@/components/form/label';
import { formButton } from '@/components/form/button';
import { formSwitcher } from '@/components/form/switcher';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { useStyle } from '@/utils/style.ts';
import { addProductsModalForm } from '@/pages/shared/add-products-form/products-modal';
import { AddProductsFormEvents, AddProductsFormViews } from '@/pages/shared/add-products-form/model.ts';
import { addProductsTable } from '@/pages/shared/add-products-form/products-table';
import { declOfNum } from '@/helpers';

const emit = defineEmits(Object.values(AddProductsFormEvents));

const props = defineProps({
  buttonGap: {
    type: String,
    default: '0px',
  },
  /**
   * v-model:values
   */
  values: {
    type: Array as PropType<Array<string>>,
    default: () => [],
  },
  /**
   * v-model:protected
   */
  protected: {
    type: Boolean,
    default: false,
  },
  /**
   * Без лейбла
   */
  withoutLabel: {
    type: Boolean,
    default: false,
  },
  /**
   * можно выбрать только один товар
   */
  singleChoose: {
    type: Boolean,
    default: false,
  },
  /**
   * Варианты отображения
   */
  view: {
    type: String as PropType<AddProductsFormViews>,
    validator: (val: AddProductsFormViews) => Object.values(AddProductsFormViews).includes(val),
    default: AddProductsFormViews.primary,
  },
  /**
   * Какие ключи передавать в emit(update:value)
   */
  productKey: {
    type: String,
    default: 'id',
    validator: (val: FormButtonViews) => ['id', 'rootId'].includes(val),
  },
  tableWithDelete: {
    type: Boolean,
    default: false,
  },
  withProtected: {
    type: Boolean,
    default: false,
  },
});

const isOpenModal = ref(false);

const { b } = useStyle('add-products-form');

const resultText = computed(() => {
  const count = props.values.length;
  const first = declOfNum(count, ['Добавлен', 'Добавлено', 'Добавлено']);
  const last = declOfNum(count, ['товар', 'товара', 'товаров']);

  return `${first} ${count} ${last}`;
});

function onUpdateValues(values: Array<string>) {
  emit(AddProductsFormEvents.updateValues, values);
}

function onUpdateProductValues(values: any) {
  emit(AddProductsFormEvents.updateProductValues, values);
}

function onUpdateProtected(isProtected: boolean) {
  emit(AddProductsFormEvents.updateProtected, isProtected);
}
</script>

<style scoped lang="scss">
.add-products-form {
  display: block;

  &__add-tree-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
    grid-column-gap: 16px;
  }

  &__count {
    @include fontSemi16;
    margin-left: 24px;
  }

  &__table {
    width: 100%;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }
}
</style>
