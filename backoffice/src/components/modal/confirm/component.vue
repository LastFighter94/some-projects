<template>
  <modalDialog
    max-width="540px"
    v-model:visible="visibleDialog"
    :gaps="ModalDialogGaps.large"
    @update:visible="emitVisibleDialog"
  >
    <blockLoader
      :status="loaderStatus"
      :loading-text="loadingText"
      :success-text="$t('block.loader.finished')"
    >
      <div :class="b()">
        <div :class="b('title')">
          {{ title }}
        </div>
        <div v-if="description" :class="b('description')">
          {{ description }}
        </div>
        <div :class="b('buttons')">
          <formButton
            :color="FormButtonColors.black"
            :view="FormButtonViews.tertiary"
            @click="visibleDialog = false"
          >
            {{ $t('modal.confirm.cancel') }}
          </formButton>
          <formButton
            :color="actionButtonColor"
            @click="confirm"
          >
            {{ actionButtonName }}
          </formButton>
        </div>
      </div>
    </blockLoader>
  </modalDialog>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { ref, watch } from 'vue';
import { modalDialog } from '@/components/modal/dialog';
import { ModalConfirmEvents } from '@/components/modal/confirm/model.ts';
import { formButton } from '@/components/form/button';
import { useStyle } from '@/utils/style.ts';
import { FormButtonColors, FormButtonViews } from '@/components/form/button/model.ts';
import { translate } from '@/utils/i18n.ts';
import { ModalDialogGaps } from '@/components/modal/dialog/model.ts';
import { blockLoader } from '@/components/blocks/loader';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';

const emit = defineEmits(Object.values(ModalConfirmEvents));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
  /**
   * Заголовок
   */
  title: {
    type: String,
    default: translate('modal.confirm.areYouSure'),
  },
  /**
   * Описание
   */
  description: {
    type: String,
    default: '',
  },
  /**
   * Наименование кнопки действия
   */
  actionButtonName: {
    type: String,
    default: translate('modal.confirm.submit'),
  },
  /**
   * Цвет основной кнопки
   */
  actionButtonColor: {
    type: String as PropType<FormButtonColors>,
    validator: (val: FormButtonColors) => Object.values(FormButtonColors).includes(val),
    default: FormButtonColors.blue,
  },
  /**
   * Текст - когда идет лоадинг {props.status=loading}
   */
  loadingText: {
    type: String,
    default: '',
  },
  /**
   * Статус загрузки
   */
  loaderStatus: {
    type: String as PropType<BlockLoaderStatuses>,
    validator: (val: BlockLoaderStatuses) => Object.values(BlockLoaderStatuses).includes(val),
    default: BlockLoaderStatuses.default,
  },
});

const { b } = useStyle('modal-confirm');

const visibleDialog = ref(props.visible);

watch(() => props.visible, (visible: boolean) => {
  visibleDialog.value = visible;
});

function emitVisibleDialog(value: boolean) {
  emit(ModalConfirmEvents.updateVisible, value);
}

function confirm() {
  emit(ModalConfirmEvents.confirm);
}
</script>

<style scoped lang="scss">
.modal-confirm {
  &__title {
    @include fontBold20;
    text-align: center;
  }

  &__description {
    @include font16;
    margin-top: 8px;
    text-align: center;
  }

  &__buttons {
    display: flex;
    grid-column-gap: 32px;
    justify-content: center;
    align-items: center;
    margin-top: 36px;
    margin-bottom: 10px;

    & > * {
      min-width: 140px;
    }
  }
}
</style>
