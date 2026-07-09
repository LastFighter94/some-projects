<template>
  <div :class="b()" :style="`--modal-context-width: ${width};`">
    <ClientOnly>
      <component
        :is="activeComponent"
        ref="dropdownRef"
        :placement="placement as Placement"
        :popper-class="b('block', { theme })"
        no-auto-focus
        :shown="isOpen"
        :auto-hide="autoHide"
        :triggers="triggers"
        :distance="offsetMain"
        :skidding="offsetCross"
        :delay="delay"
        @show="onShowPopover"
        @hide="onHidePopover"
      >
        <slot :close="close" />

        <template #popper>
          <div
            :class="b('popper-content')"
            :style="`--modal-context-width: ${width};`"
          >
            <slot name="popper" :close="close" />
          </div>
        </template>
      </component>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { PropType, ref, computed } from 'vue';
import { Dropdown, Placement, TriggerEvent, Menu } from 'floating-vue';
import { useStyle } from '@/shared/lib/style.ts';
import 'floating-vue/dist/style.css';
import {
  ModalDropDownEvents,
  ModalDropDownPlacements,
  ModalDropDownThemes,
} from '@/shared/ui/modal/dropdown/model.ts';

const emit = defineEmits(Object.values(ModalDropDownEvents));

const props = defineProps({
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
    validator: (value: string) => ModalDropDownPlacements.includes(value),
    default: 'bottom',
  },

  /**
   * Варианты отображения
   */
  theme: {
    type: String,
    validator: (value: string) => ModalDropDownThemes.includes(value),
    default: 'primary',
  },

  /**
   * Отображать треугольную стрелку
   */
  isShowArrow: {
    type: Boolean,
    default: false,
  },
  /**
   * Сам скроется если кликнули за пределами всплывашки
   */
  autoHide: {
    type: Boolean,
    default: true,
  },
  /**
   * На какие события будет открываться или закрываться
   * Если передать :triggers=[] тогда нужно будет управлять открытием и закрытием через open() и close()
   */
  triggers: {
    type: Array as PropType<Array<TriggerEvent>>,
    default: () => ['click'],
  },
  /**
   * Отступ по главной оси
   */
  offsetMain: {
    type: Number,
    default: 8,
  },
  /**
   * Отступ по дополнительной оси
   */
  offsetCross: {
    type: Number,
    default: 0,
  },
  /**
   * Задержка
   */
  delay: {
    type: Number,
    default: 0,
  },
  /**
   * component=menu лучше подходит для показа по ховеру triggers=['hover']
   */
  component: {
    type: String,
    default: 'accordion',
    validator: (value: string) => ['accordion', 'menu'].includes(value),
  },
});

const isOpen = ref(false);
const dropdownRef = ref<InstanceType<typeof Dropdown> | null>(null);

const { b } = useStyle('modal-accordion');

const activeComponent = computed(() => {
  return props.component === 'accordion' ? Dropdown : Menu;
});

function open() {
  isOpen.value = true;

  emit(ModalDropDownEvents.updateIsOpen, true);
}

function close() {
  isOpen.value = false;

  emit(ModalDropDownEvents.updateIsOpen, false);
}

function onShowPopover() {
  isOpen.value = true;

  emit(ModalDropDownEvents.updateIsOpen, true);
  emit(ModalDropDownEvents.show);
}

function onHidePopover() {
  isOpen.value = false;

  emit(ModalDropDownEvents.updateIsOpen, false);
  emit(ModalDropDownEvents.hide);
}

defineExpose({ open, close });
</script>

<style scoped lang="scss">
.modal-dropdown {
  position: relative;
  display: inline-block;

  &__popper-content {
    width: var(--modal-context-width, 150px);
  }
}
.modal-accordion {
  &__popper-content {
    width: var(--modal-context-width, 150px);
  }
}
</style>

<style lang="scss">
.v-popper__popper {
  z-index: 1001;
}

.v-popper__inner {
  z-index: 3;
}

.v-popper__arrow-container {
  z-index: 4;
}

.modal-dropdown__block--theme--primary {
  & .v-popper__inner {
    border: 1px solid color(grey-concrete);
    box-shadow: 0 0 16px 0 color('black', 0.07);
    border-radius: 4px;
    padding: 0;
    background-color: color(white-light);
  }

  & .v-popper__arrow-container {
    display: none;
  }
}

.modal-dropdown__block--theme--secondary {
  & .v-popper__inner {
    border: 1px solid color(grey-wild-sand);
    border-radius: 4px;
    color: color(mine-shaft);
    background-color: color(white-light);
    box-shadow: 0 5px 15px 0 color('black', 0.08);
  }

  & .v-popper__arrow-outer,
  & .v-popper__arrow-inner {
    border-color: white;
  }
}
</style>
