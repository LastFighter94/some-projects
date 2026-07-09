<template>
  <div :class="b()">
    <modalDropdown
      ref="dropdownRef"
      :width="width"
      :placement="placement"
      v-model:is-open="isOpen"
      @show="onShow"
      @hide="onHide"
    >
      <uiIcon
        :class="b('icon', { opened: isOpen })"
        name="dots-vertical"
        :size="20"
      />
      <template #popper="{ close }">
        <div :class="b('menu')">
          <slot :close="close" />
        </div>
      </template>
    </modalDropdown>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { modalDropdown } from '@/components/modal/dropdown';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import { ModalContextEvents, Placements } from '@/components/modal/context/model.ts';

const emit = defineEmits(Object.values(ModalContextEvents));

defineProps({
  /**
   * Ширина раскрываемой части
   */
  width: {
    type: String,
    default: '150px',
  },
  /**
   * Позиционирование
   */
  placement: {
    type: String,
    validator: (value: string) => Placements.includes(value),
    default: 'bottom-end',
  },
});

const isOpen = ref(false);
const dropdownRef = ref<InstanceType<typeof modalDropdown> | null>(null);

const { b } = useStyle('modal-context');

function open() {
  if (dropdownRef.value) {
    dropdownRef.value.open();
  }
}

function close() {
  if (dropdownRef.value) {
    dropdownRef.value.close();
  }
}

function onShow() {
  emit(ModalContextEvents.show);
}

function onHide() {
  emit(ModalContextEvents.hide);
}

defineExpose({ open, close });
</script>

<style scoped lang="scss">
.modal-context {
  position: relative;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;

  &__icon {
    color: color(secondary-gray-3);
    transition: color 0.25s;
    cursor: pointer;

    @include hover {
      color: color(primary-black);
    }

    &--opened {
      color: color(primary-black);
    }
  }

  &__menu {
    padding: 12px;
  }
}
</style>
