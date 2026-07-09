<template>
  <div :class="b({ icon: clear })">
    <slot>
      <span :class="b('icon-text')">{{ label }}</span>
      <UiIcon
        v-if="clear"
        :name="IconName.CLEAR"
        :class="b('icon')"
        @click="$emit(UiChipEvents.removeChip)"
      />
    </slot>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { UiChipEvents } from './model.ts';

const { b } = useStyle('ui-chip');

defineProps({
  label: {
    type: String,
    default: '',
  },
  /** * В правой части пояавится Х икон (для удаления) */
  clear: {
    type: Boolean,
    default: false,
  },
});
</script>

<style scoped lang="scss">
.ui-chip {
  display: inline-flex;
  align-items: center;
  padding: 0 8px;
  min-height: 22px;
  border-radius: 4px;

  &--icon {
    background: color(grey-wild-sand);
    display: flex;
    justify-content: space-between;
    column-gap: 14px;
    padding: 8px 12px;
    height: 40px;
    color: color(black-dark);
  }

  &__icon {
    cursor: pointer;
    width: 12px;
    min-width: 12px;
    margin: 0;
  }

  &__icon-text {
    word-break: break-word;
  }
}
</style>
