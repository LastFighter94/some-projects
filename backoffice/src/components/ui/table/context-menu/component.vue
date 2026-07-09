<template>
  <modalContext
    width="156px"
    @show="onShow"
    @hide="onHide"
  >
    <template v-slot="{ close }">
      <div :class="b('row-context')">
        <formButton
          v-if="canEdit"
          block
          :size="FormButtonSizes.small"
          @click="emitEdit(close)"
        >
          {{ $t('ui.table.edit') }}
        </formButton>
        <formButton
          v-if="canDelete"
          block
          :view="FormButtonViews.secondary"
          :size="FormButtonSizes.small"
          @click="emitDelete(close)"
        >
          {{ $t('ui.table.delete') }}
        </formButton>

        <formButton
          v-for="(item, i) in items"
          :key="i"
          block
          :view="item.buttonView"
          :size="FormButtonSizes.small"
          @click="onEmitCusomEvent(item.id)"
        >
          {{ item.text }}
        </formButton>
      </div>
    </template>
  </modalContext>
</template>

<script setup lang="ts">
import { FormButtonSizes, FormButtonViews } from '@/components/form/button/model.ts';
import { useStyle } from '@/utils/style.ts';
import { modalContext } from '@/components/modal/context';
import { formButton } from '@/components/form/button';
import {
  UiTableContextMenuDefault,
  UiTableContextMenuEvents,
  UiTableContextMenuProps,
} from '@/components/ui/table/context-menu/model.ts';

const emit = defineEmits(Object.values(UiTableContextMenuEvents));

withDefaults(defineProps<UiTableContextMenuProps>(), UiTableContextMenuDefault);

const { b } = useStyle('table-context-menu');

function emitEdit(close: () => void):void {
  close();
  emit(UiTableContextMenuEvents.edit);
}

function emitDelete(close: () => void):void {
  close();
  emit(UiTableContextMenuEvents.delete);
}

function onShow() {
  emit(UiTableContextMenuEvents.show);
}

function onHide() {
  emit(UiTableContextMenuEvents.hide);
}

function onEmitCusomEvent(id: string) {
  emit(UiTableContextMenuEvents.customContextMenuEvent, id);
}
</script>

<style scoped lang="scss">
.table-context-menu {
  &__row-context {
    & > * + * {
      margin-top: 6px;
    }
  }
}
</style>
