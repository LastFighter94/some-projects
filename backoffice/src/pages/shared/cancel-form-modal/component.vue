<template>
  <modalDialog
    max-width="540px"
    :visible="visible"
    @update:visible="onUpdateVisible"
  >
    <div :class="b()">
      <div :class="b('title')">{{ title }}</div>
      <div :class="b('subtitle')">{{ subtitle }}</div>

      <div :class="b('actions')">
        <formButton
          :view="FormButtonViews.tertiary"
          @click="emit(CancelFormModalEvents.continue)"
        >Вернуться</formButton>

        <formButton
          :color="FormButtonColors.red"
          @click="emit(CancelFormModalEvents.cancel)"
        >Выйти</formButton>
      </div>
    </div>
  </modalDialog>
</template>

<script setup lang="ts">
import { modalDialog } from '@/components/modal/dialog';
import { formButton } from '@/components/form/button';
import { FormButtonViews, FormButtonColors } from '@/components/form/button/model';
import { CancelFormModalEvents } from './model';
import { useStyle } from '@/utils/style.ts';

defineProps({
  /**
     * v-model:visible
     */
  visible: {
    type: Boolean,
    default: false,
  },

  title: {
    type: String,
    default: 'Выйти без сохранения изменений?',
  },

  subtitle: {
    type: String,
    default: 'Все несохраненные изменения будут удалены. Вы уверены, что хотите выйти?',
  },
});

const emit = defineEmits(Object.values(CancelFormModalEvents));

const { b } = useStyle('cancel-form-modal');

function onUpdateVisible(event: boolean) {
  emit(CancelFormModalEvents.updateVisible, event);
}
</script>

<style scoped lang="scss">
.cancel-form-modal {
  text-align: center;
  padding: 56px 8px;

  &__title {
    @include fontBold20;
    margin-bottom: 8px;
  }

  &__subtitle {
    @include font16;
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
