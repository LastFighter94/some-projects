<template>
  <modalDialog
    max-width="640px"
    title="Отменить заказ № 003-0405123456/1?"
    v-model:visible="localVisible"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('title')">Выберите причину отмены заказа:</div>

    <formRadio
      label="Отказ клиента"
      v-model:value="selectedRadio"
      :model-value="1"
      :class="b('radio')"
    />

    <formRadio
      label="Отсутствие товара на складе"
      v-model:value="selectedRadio"
      :model-value="2"
      :class="b('radio')"
    />

    <formRadio
      label="Не удалось связаться с заказчиком"
      v-model:value="selectedRadio"
      :model-value="3"
      :class="b('radio')"
    />

    <div :class="b('description')">Данное действие нельзя отменить</div>

    <div :class="b('actions')">
      <formButton
        :view="FormButtonViews.tertiary"
        @click="emitVisibleDialog(false)"
      >Вернуться</formButton>

      <formButton>Отменить заказ</formButton>
    </div>
  </modalDialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { HistoryModalEvents } from './model';
import { modalDialog } from '@/components/modal/dialog';
import { formRadio } from '@/components/form/radio';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model';
import { useStyle } from '@/utils/style.ts';

const emit = defineEmits(Object.values(HistoryModalEvents));

const { b } = useStyle('cancel-modal');

const props = defineProps({
  /**
     * v-model:visible
     */
  visible: {
    type: Boolean,
    default: false,
  },
});

const localVisible = ref(props.visible);
const selectedRadio = ref(1);

function emitVisibleDialog(value: boolean) {
  emit(HistoryModalEvents.updateVisible, value);
}
</script>

<style scoped lang="scss">
.cancel-modal {
  &__title {
    margin-bottom: 16px;
  }

  &__radio {
    &:not(:last-child) {
      margin-bottom: 16px;
    }
  }

  &__description {
    margin-top: 32px;
    color: color('secondary-gray-4')
  }

  &__actions {
    margin-top: 32px;
    display: flex;
    justify-content: flex-end;
    gap: 16px;
  }
}
</style>
