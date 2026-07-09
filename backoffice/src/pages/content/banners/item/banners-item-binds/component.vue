<template>
  <div :class="b()">
    <template v-if="items.length">
      <template v-if="bind === BindValues.categories">
        <div :class="b('categories')">
          <div
            v-for="item in (items as TreeItem[])"
            :key="item.id"
            :class="b('category')"
          >
            <div :class="b('category-name')">
              <span :class="b('category-locale')">{{ item.locale?.baseStoreId }}:</span>
              {{ item.name }}
            </div>
            <uiIcon
              name="delete"
              :class="b('delete')"
              @click="onDelete(BindValues.categories, (item.id as string))"
            />
          </div>
        </div>
      </template>
      <template v-if="bind === BindValues.products">
        <uiTable
          :class="b('table')"
          :columns="tableColumns"
          :rows="items"
          :show-table-paginator="false"
          @update:row="$event => showDeleteModal($event.row)"
        />
      </template>
    </template>

    <div v-else-if="emptyText" :class="b('empty')">{{ emptyText }}</div>

    <template v-if="bind === BindValues.query">
      <div :class="b('queries')">
        <div v-for="(item, i) in queryItems" :key="i" :class="b('query')">
          <formInput
            :value="item"
            :class="b('query-select')"
            @update:value="$event => onUpdateQueryValue($event, i)"
          />

          <uiIcon
            name="delete"
            :class="b('delete')"
            @click="onDelete(BindValues.query, i)"
          />
        </div>

        <div :class="b('add-query')" @click="onAddQuery">
          <uiIcon name="plus-circle" :size="16" />

          Добавить поле
        </div>
      </div>
    </template>
  </div>

  <modalDialog
    v-if="isDeleteModalVisible"
    max-width="540px"
    v-model:visible="isDeleteModalVisible"
  >
    <div :class="b('modal')">
      <div :class="b('title')">Вы уверены, что хотите отвязать товар?</div>

      <div :class="b('actions')">
        <formButton
          :view="FormButtonViews.tertiary"
          @click="isDeleteModalVisible = false"
        >Отмена</formButton>

        <formButton
          :color="FormButtonColors.red"
          @click="onDelete(BindValues.products, productToDelete)"
        >Отвязать</formButton>
      </div>
    </div>
  </modalDialog>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import { ProductDto } from '@/api/generated/product';
import { BindValues } from '@/pages/content/banners/item/models';
import { TreeItem } from '@/pages/shared/add-categories-form/categories-modal/model';
import { useStyle } from '@/utils/style';
import { translate } from '@/utils/i18n';
import { UiTableColumn } from '@/components/ui/table/model';
import { ProductPhoto } from '@/pages/catalog/shared/product-photo';
import { deleteItem } from './delete-item';
import { uiTable } from '@/components/ui/table';
import { BannersItemBindsEvents } from './models';
import { uiIcon } from '@/components/ui/icon';
import { formInput } from '@/components/form/input';
import { FormButtonViews, FormButtonColors } from '@/components/form/button/model';
import { modalDialog } from '@/components/modal/dialog';
import { formButton } from '@/components/form/button';

const props = defineProps({
  bind: {
    type: String as PropType<BindValues>,
    validator: (val: BindValues) => Object.values(BindValues).includes(val),
    default: BindValues.categories,
  },

  items: {
    type: Array as PropType<any>,
    default: () => [],
  },
});

const { b } = useStyle('banners-item-binds');

const emit = defineEmits(Object.values(BannersItemBindsEvents));

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.catalog-products.id'), field: 'id' },
  { label: translate('page.product-modal.photo'), field: 'media', renderComponent: ProductPhoto, width: '60px' },
  { label: translate('page.catalog-products.name'), field: 'name' },
  { label: translate('page.catalog-products.code'), field: 'code', renderField: (row: ProductDto) => row.externalCodes?.map((item) => item.code).join(',') },
  { label: '', field: '', renderComponent: deleteItem, width: '44px' },
];

const isDeleteModalVisible = ref(false);
const productToDelete = ref<any>();

const queryItems = computed(() => {
  if (BindValues.query !== props.bind) {
    return [];
  }

  return props.items?.length ? props.items : [''];
});

const emptyText = computed(() => {
  if (props.bind === BindValues.products) {
    return translate('page.banners-item.emptyProducts');
  }

  if (props.bind === BindValues.query) {
    return null;
  }

  return translate('page.banners-item.emptyCategories');
});

function onAddQuery() {
  emit(BannersItemBindsEvents.update, {
    type: BindValues.query,
    items: [...queryItems.value, ''],
  });
}

function showDeleteModal(row: any) {
  isDeleteModalVisible.value = true;

  productToDelete.value = row;
}

function onDelete(type: BindValues, id: string | number) {
  isDeleteModalVisible.value = false;

  emit(BannersItemBindsEvents.delete, {
    type,
    id,
  });
}

function onUpdateQueryValue(value: string, i: number) {
  const updatedItems = [...queryItems.value];
  updatedItems[i] = value;

  emit(BannersItemBindsEvents.update, {
    type: BindValues.query,
    items: [...updatedItems],
  });
}
</script>

<style scoped lang="scss">
.banners-item-binds {
  &__empty {
    @include fontSemi14;
  }

  &__delete {
    cursor: pointer;
    color: color('primary-blue');
  }

  &__category {
    display: flex;
    justify-content: space-between;
    padding: 12px 0;
    margin-bottom: 8px;
  }

  &__category-locale {
    @include fontSemi14;
  }

  &__queries {
    width: 520px;
    display: flex;
    flex-wrap: wrap;
  }

  &__query {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 24px;
  }

  &__query-select {
    width: 480px;
  }

  &__add-query {
    display: flex;
    align-items: center;
    gap: 14px;
    color: color('secondary-green');
    margin-top: 14px;
    cursor: pointer;
    margin-left: auto;
  }

  &__delete {
    color: color('primary-blue');
    cursor: pointer;
  }

  &__modal {
    text-align: center;
    padding: 56px 8px;
  }

  &__title {
    @include fontBold20;
    margin-bottom: 36px;
  }

  &__actions {
    display: grid;
    grid-template-columns: 140px 140px;
    justify-content: center;
    gap: 32px;
  }
}
</style>
