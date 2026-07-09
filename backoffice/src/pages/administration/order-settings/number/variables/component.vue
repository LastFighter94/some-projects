<template>
  <modalDialog
    max-width="640px"
    :title="$t('page.order-settings-number.varibleTitle')"
    v-model:visible="localVisible"
    @update:visible="emitVisibleDialog"
  >
    <div
      v-for="(value, key, i) in items"
      :key="i"
      :class="b('varible')"
    >
      <div :class="b('prefix')">{{ key }}</div>
      <div :class="b('description')">{{ value }}</div>
      <uiIcon
        name="plus-circle"
        :class="b('icon')"
        @click="onClickPlus(key as string)"
      />
    </div>
  </modalDialog>
</template>

<script setup lang="ts">
import { PropType, ref } from 'vue';
import { VariblesEvents } from './model';
import { modalDialog } from '@/components/modal/dialog';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';

const emit = defineEmits(Object.values(VariblesEvents));

const { b } = useStyle('varibles');

const props = defineProps({
  /**
     * v-model:visible
     */
  visible: {
    type: Boolean,
    default: false,
  },

  items: {
    type: Object as PropType<{ [key: string]: string }>,
    default: () => {},
  },
});

const localVisible = ref(props.visible);

function emitVisibleDialog(value: boolean) {
  emit(VariblesEvents.updateVisible, value);
}

function onClickPlus(prefix: string) {
  emit(VariblesEvents.select, prefix);

  emitVisibleDialog(false);
}
</script>

<style scoped lang="scss">
.varibles {
  &__varible {
    @include font16;

    display: grid;
    grid-template-columns: 1fr 1fr 36px;
    margin-bottom: 8px;
  }

  &__icon {
    cursor: pointer;
    color: color('primary-blue');
    border-radius: 100%;
  }
}
</style>
