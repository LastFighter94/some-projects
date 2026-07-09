<template>
  <modalDialog
    max-width="1132px"
    :title="'Просмотр изменений'"
    v-model:visible="localVisible"
    :loader-status="loaderStatus"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('table')">
      <div :class="b('row')">
        <div :class="b('row-item')">Поле (Название атрибута)</div>
        <div :class="b('row-item')">Было</div>
        <div :class="b('row-item')">Стало</div>
      </div>
      <uiCollapse
        v-for="item in changes?.sections"
        :key="item.name"
        :view="UiCollapseView.fourth"
        :label="item.name"
        force-show
      >
        <div
          v-for="diff in item.diffs"
          :key="diff.field"
          :class="b('row')">
          <div :class="b('row-item')">{{ diff.field }}</div>
          <div :class="b('row-item')">
            {{ diff.oldValue ? diff.oldValue : '-' }}
          </div>
          <div
            :class="b('row-item', {
              changed: true,
            })"
          >
            {{ diff.newValue ? diff.newValue : '-' }}
          </div>
        </div>
      </uiCollapse>
    </div>
    <div :class="b('footer')">
      <formButton
        :view="FormButtonViews.secondary"
      >
        Восстановить
      </formButton>
      <formButton
        @click="emitVisibleDialog(false)"
      >
        Закрыть
      </formButton>
    </div>
  </modalDialog>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { ViewChangesEvents } from './model';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { uiCollapse } from '@/components/ui/collapse';
import { UiCollapseView } from '@/components/ui/collapse/model';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model';
import { modalDialog } from '@/components/modal/dialog';
import { useStyle } from '@/utils/style.ts';
import api from '@/api';
import { ProductDiffResponse } from '@/api/generated/product';

const emit = defineEmits(Object.values(ViewChangesEvents));

const { b } = useStyle('view-changes');

const props = defineProps({
  /**
     * v-model:visible
     */
  visible: {
    type: Boolean,
    default: false,
  },
  id: {
    type: String,
    default: '',
  },
});

const localVisible = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const changes = ref<ProductDiffResponse>();

function emitVisibleDialog(value: boolean) {
  emit(ViewChangesEvents.updateVisible, value);
}

onMounted(async () => {
  const { data } = await api.product.product.getDiff(props.id);

  changes.value = data;
});
</script>

<style scoped lang="scss">
.view-changes {
  &__footer {
    display: flex;
    gap: 16px;
    justify-content: flex-end;
    margin-top: 32px;
  }

  &__row {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 16px;
  }

  &__row-item {
    margin: 16px 8px;
    padding: 8px;

    &--changed {
      background-color: rgba(255, 181, 69, 0.1);
    }
  }
}
</style>
