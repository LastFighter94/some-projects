<template>
  <modalDialog
    max-width="640px"
    :title="$t('page.communications-data.creatingNewCommunication')"
    v-model:visible="localVisible"
    @update:visible="emitVisibleDialog"
  >
    <p>{{ $t('page.communications-data.communicationChannel') }}</p>
    <div :class="b('radio-buttons-container')">
      <formRadio
        v-for="channel in channels"
        :key="channel"
        :label="channel"
        v-model:value="selectedValue"
        :model-value="channel[0]"
      />
    </div>

    <div :class="b('buttons-container')">
      <formButton
        :view="FormButtonViews.secondary"
        :color="FormButtonColors.black"
        @click="localVisible = false"
      >
        Отменить
      </formButton>

      <formButton @click="emitShowTemplatesModal">
        Выбрать шаблон
      </formButton>
    </div>
  </modalDialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { modalDialog } from '@/components/modal/dialog';
import { formRadio } from '@/components/form/radio';
import { formButton } from '@/components/form/button';
import {
  communicationChannels,
  CommunicationsModalEvents,
} from '@/pages/administration/order-list/item/communications-data/model.ts';
import { FormButtonColors, FormButtonViews } from '@/components/form/button/model.ts';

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
const selectedValue = ref<string | null>(null);

const channels = [
  communicationChannels.sms,
  communicationChannels.email,
  communicationChannels.push,
];

const emit = defineEmits(Object.values(CommunicationsModalEvents));

function emitVisibleDialog(value: boolean) {
  emit(CommunicationsModalEvents.updateVisible, value);
}

function emitShowTemplatesModal() {
  emitVisibleDialog(false);
  emit(CommunicationsModalEvents.showTemplateModal);
}
const { b } = useStyle('create-new-communication-modal');
</script>

<style scoped lang="scss">
$block: create-new-communication-modal;

.#{$block} {
  &__radio-buttons-container {
    display: flex;
    gap: 40px;
    align-items: center;
    margin-bottom: 36px;
  }

  &__buttons-container {
    display: flex;
    gap: 16px;
    justify-content: flex-end;
    align-items: center;
  }
}
</style>
