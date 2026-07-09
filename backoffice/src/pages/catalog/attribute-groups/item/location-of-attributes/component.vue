<template>
  <div :class="b('container')">
    <div :class="b('title')">Расположение атрибутов</div>

    <div :class="b('subtitle')">
      <span>Позиционирование атрибутов влияет на то, как атрибуты будут отображаться на карточке товара в разделе "Атрибуты". </span>
    </div>

    <div :class="b('blocks')">
      <div :class="b('block')" data-selenium-id="attributes-left-container">
        <EmptyList v-if="!leftBlock.length" />
        <formSortable
          :value="leftBlock"
          grid-template="1fr auto auto"
          :class="b('sortable')"
          group-id="attributes"
          :can-dag-on-all-row="true"
          @update:value="($event) => onUpdateSort(AttributeInfoDtoColumnEnum.Left, $event)"
        >
          <template #body="{ row }">
            <div :class="b('attr-item')" :data-selenium-id="`attributes-row-${row.id}`">
              {{ row.currentIndex + 1 }}. {{ row.name }}

              <div
                :class="b('delete-button')"
                :data-selenium-id="`attributes-row-delete-${row.id}`"
                @click="onClickDelete(AttributeInfoDtoColumnEnum.Left, row.id)">
                <uiIcon name="delete" />
              </div>
            </div>
          </template>
        </formSortable>

        <!-- <div
          v-else
          :class="b('block-empty')"
        >
          <div :class="b('icon-wrapper')">
            <uiIcon
              name="switch-horizontal"
              :size="64"
              :class="b('icon')"
            />
          </div>

          <div :class="b('empty-title')">Здесь пока что пусто</div>
          <div :class="b('empty-subtitle')">В карточке товара атрибуты категории располагаются в две колонки. Выберите их расположение для отображения на странице.</div>
        </div> -->
      </div>
      <div :class="b('block')" data-selenium-id="attributes-right-container">
        <EmptyList v-if="!rightBlock.length" />
        <formSortable
          :value="rightBlock"
          grid-template="1fr auto auto"
          :class="b('sortable')"
          group-id="attributes"
          :can-dag-on-all-row="true"
          @update:value="($event) => onUpdateSort(AttributeInfoDtoColumnEnum.Right, $event)"
        >
          <template #body="{ row }">
            <div :class="b('attr-item')" :data-selenium-id="`attributes-row-${row.id}`">
              {{ row.currentIndex + 1 }}. {{ row.name }}

              <div
                :class="b('delete-button')"
                :data-selenium-id="`attributes-row-delete-${row.id}`"
                @click="onClickDelete(AttributeInfoDtoColumnEnum.Right, row.id)"
              >
                <uiIcon name="delete" />
              </div>
            </div>
          </template>
        </formSortable>

        <!-- <div
          v-else
          :class="b('block-empty')"
        >
          <div :class="b('icon-wrapper')">
            <uiIcon
              name="switch-horizontal"
              :size="64"
              :class="b('icon')"
            />
          </div>

          <div :class="b('empty-title')">Здесь пока что пусто</div>
          <div :class="b('empty-subtitle')">В карточке товара атрибуты категории располагаются в две колонки. Выберите их расположение для отображения на странице.</div>
        </div> -->
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">
import { clone } from 'lodash';
import { PropType } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { formSortable } from '@/components/form/sortable';
import { uiIcon } from '@/components/ui/icon';
import { LocationOfAttributesEvents } from './model';
import { AttributeInfoDtoColumnEnum } from '@/api/generated/product';
import { AttributeItem } from '../model';
import EmptyList from './empty-list.vue';

const props = defineProps({
  /**
     * v-model:leftBlock
     */
  leftBlock: {
    type: Array as PropType<Array<AttributeItem>>,
    default: () => [],
  },
  /**
     * v-model:rightBlock
     */
  rightBlock: {
    type: Array as PropType<Array<AttributeItem>>,
    default: () => [],
  },
});

const emit = defineEmits(Object.values(LocationOfAttributesEvents));

const { b } = useStyle('location-of-attributes');

function onClickDelete(column: AttributeInfoDtoColumnEnum, id: string) {
  const items = column === AttributeInfoDtoColumnEnum.Left ? props.leftBlock : props.rightBlock;
  const emitName = column === AttributeInfoDtoColumnEnum.Left ? LocationOfAttributesEvents.updateLeftBlock : LocationOfAttributesEvents.updateRightBlock;

  const cloneItems = clone(items);
  const index = cloneItems.findIndex((item) => item.id === id);

  cloneItems.splice(index, 1);

  emit(emitName, cloneItems);
}

async function onUpdateSort(column: AttributeInfoDtoColumnEnum, values: AttributeItem[]) {
  const emitName = column === AttributeInfoDtoColumnEnum.Left ? LocationOfAttributesEvents.updateLeftBlock : LocationOfAttributesEvents.updateRightBlock;

  const cloneValues = clone(values);

  cloneValues.map((item) => {
    item.column = column;

    return item;
  });

  emit(emitName, cloneValues);
}
</script>

<style scoped lang="scss">
.location-of-attributes {
  &__blocks {
    display: grid;
    gap: 16px;
    grid-template-columns: 1fr 1fr;
    margin-top: 16px;
  }

  &__sortable {
    height: 100%;
    position: relative;
    z-index: 3;

    & > :deep(div) {
      height: 100%;
    }
  }

  &__block {
    border-radius: 12px;
    background-color: color('white');
    padding: 24px;
    position: relative;
    min-height: 280px;
  }

  &__block-empty {
    height: 568px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
  }

  &__delete-button {
    align-self: center;
    cursor: pointer;
  }

  &__title {
    @include font18;
    margin-top: 24px;
  }

  &__subtitle {
    @include font16;
    margin-top: 8px;
    color: color('secondary-gray-4');
  }

  &__icon-wrapper {
    width: 100px;
    height: 100px;
    background-color: color('disabled');
    border-radius: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__icon {
    color: color('primary-blue');
  }

  &__empty-title {
    @include fontSemi16;
    margin-top: 16px;
  }

  &__empty-subtitle {
    text-align: center;
    margin-top: 16px;
    width: 458px;
  }

  &__attr-item {
    display: grid;
    grid-template-columns: 1fr auto auto;
  }
}
</style>
