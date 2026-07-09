<template>
  <blockLoader
    :status="loaderStatus"
  >
    <div
      :class="b({
        'with-protect': !protected,
      })">
      <div :class="b('head')" :style="headStyle">
        <div :class="b('head-item')">ID товара</div>
        <div :class="b('head-item')">Фото</div>
        <div :class="b('head-item')">Название</div>
        <div :class="b('head-item')">Код товара</div>
        <div v-if="tableWithDelete" :class="b('head-item')" />
        <div :class="b('head-item')" />
      </div>
      <formSortable
        grid-template="minmax(150px, 1fr) 80px minmax(150px, 1fr) minmax(150px, 1fr) auto auto"
        v-model:value="localItems"
        :class="b('body')"
        @update:value="onUpdateSort"
      >
        <template #body="{ row }">
          <div :class="b('body-item')">{{ row.id }}</div>
          <div :class="b('body-item', { image: true })"><img :src="getImage(row.media?.mainImage?.links)" :class="b('image')" alt=""></div>
          <div :class="b('body-item')">{{ row.name }}</div>
          <div :class="b('body-item')">{{ row.externalCodes.map((item: any) => item.code).join(',') }}</div>
          <uiIcon
            v-if="tableWithDelete"
            name="delete"
            :class="b('delete')"
            @click="showDeleteModal(row)"
          />
        </template>
      </formSortable>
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
            @click="onDelete(productToDelete)"
          >Отвязать</formButton>
        </div>
      </div>
    </modalDialog>
  </blockLoader>
</template>

<script setup lang="ts">
import { computed, PropType, ref, watch } from 'vue';
import { useStyle } from '@/utils/style';
import { formSortable } from '@/components/form/sortable';
import api from '@/api';
import { ProductDto } from '@/api/generated/product';
import { ProductPhotoSizes } from '@/api/model/product';
import { useMultimedia } from '@/composables/multimedia';
import { AddProductsModalFormTableEvents } from './model';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model';
import { blockLoader } from '@/components/blocks/loader';
import { uiIcon } from '@/components/ui/icon';
import { modalDialog } from '@/components/modal/dialog';
import { formButton } from '@/components/form/button';
import { FormButtonViews, FormButtonColors } from '@/components/form/button/model';

const emit = defineEmits(Object.values(AddProductsModalFormTableEvents));

const props = defineProps({
  /**
   * v-model:values
   */
  values: {
    type: Array as PropType<Array<string>>,
    default: () => [],
  },

  tableWithDelete: {
    type: Boolean,
    default: false,
  },
  withProtected: {
    type: Boolean,
    default: false,
  },
  protected: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('add-products-table');

const multimedia = useMultimedia();

const localItems = ref<ProductDto[]>([]);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const isDeleteModalVisible = ref(false);
const productToDelete = ref<any>();

const headStyle = computed(() => {
  const gridTemplateColumns = props.tableWithDelete ? 'minmax(150px, 1fr) 80px minmax(150px, 1fr) minmax(150px, 1fr) 30px 30px' : 'minmax(150px, 1fr) 80px minmax(150px, 1fr) minmax(150px, 1fr) 60px';

  return {
    gridTemplateColumns,
  };
});

watch(() => props.values, () => {
  if (!props.values.length) {
    localItems.value = [];
  } else if (!isEqual(localItems.value, props.values)) {
    loadProducts(props.values);
  }
}, {
  immediate: true,
});

async function loadProducts(ids: string[]) {
  try {
    loaderStatus.value = BlockLoaderStatuses.loading;

    const { data } = await api.product.product.getByIds(ids);

    localItems.value = props.values.map((item) => {
      return data.find((product) => product.id === item);
    }).filter(Boolean) as ProductDto[];
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    loaderStatus.value = BlockLoaderStatuses.default;
  }
}

function getImage(links: any) {
  const image = links?.[ProductPhotoSizes.xsRetina] || null;

  return image ? multimedia.getSrc(image) : '';
}

function onUpdateSort() {
  const productIds = localItems.value.map((item) => item.id);

  emit(AddProductsModalFormTableEvents.update, productIds);
  emit(AddProductsModalFormTableEvents.updateProductValues, localItems.value);
}

function onDelete(row: ProductDto) {
  const otherProducts = localItems.value.filter((item) => item.id !== row.id);
  const otherProductsIds = otherProducts.map((item) => item.id);

  emit(AddProductsModalFormTableEvents.update, otherProductsIds);
  emit(AddProductsModalFormTableEvents.updateProductValues, otherProducts);

  isDeleteModalVisible.value = false;
  productToDelete.value = undefined;
}

function showDeleteModal(row: any) {
  isDeleteModalVisible.value = true;

  productToDelete.value = row;
}

function isEqual(array1: ProductDto[], array2: string[]) {
  if (array1.length !== array2.length) {
    return false;
  }

  const productIds = array1.map((item) => item.id);

  if (array1.length > array2.length) {
    return productIds.every((item) => array2.some((productId) => productId === item));
  }

  return array2.every((item) => productIds.some((productId) => productId === item));
}
</script>

<style scoped lang="scss">
.add-products-table {
  width: 100%;
  margin-top: 26px;
  box-shadow: 0 0 16px 0 color('black', 0.07);
  overflow-x: auto;
  overflow-y: hidden;
  border-radius: 12px;

  &--with-protect {
    & :deep(.ui-sortable__row:nth-child(n+4)) {
      background: rgba(245, 245, 249, 0.50);
    }
  }

  &__head {
    @include fontSemi14;
    line-height: 18px;
    background-color: color(secondary-gray-1);
    border-bottom: 1px solid color(gray-30);
    display: grid;
    align-items: center;
    height: 50px;
    grid-column-gap: 8px;
    border-radius: 12px 12px 0 0;
    column-gap: 18px;

    & > div:first-child {
      padding-left: 20px;
    }

    & > div:last-child {
      padding-right: 20px;
    }
  }

  &__body {
    background-color: color('white');
    border-radius: 0 0 12px 12px;
  }

  &__body-item {
    &--image {
      width: 48px;
      height: 48px;
      border-radius: 8px;
      overflow: hidden;
      align-items: center;
      justify-content: center;
      display: flex;
    }

    &:first-child {
      padding-left: 20px;
    }
  }

  &__image {
    display: block;
    height: 100%;
    object-fit: contain;
    width: 100%;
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
