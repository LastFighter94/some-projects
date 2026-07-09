<template>
  <div
    :class="b()"
    :style="`--modal-context-width: ${width};--modal-context-max-width: ${maxWidth};`"
  >
    <component
      v-bind="{ ...dynamicProps }"
      :is="activeComponent"
      ref="dropdownRef"
      :placement="placement as Placement"
      :popper-class="b('block', { theme })"
      no-auto-focus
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
          :style="`--modal-context-width: ${width};--modal-context-max-width: ${maxWidth};`"
        >
          <slot name="popper" :close="close" />
        </div>
      </template>
    </component>
  </div>
</template>

<script setup lang="ts">
import { PropType, ref, computed } from 'vue';
import { Dropdown, Placement, TriggerEvent, Menu } from 'floating-vue';
import { useStyle } from '@/utils/style.ts';
import { Placements } from '@/components/modal/context/model.ts';
import 'floating-vue/dist/style.css';
import { ModalDropDownEvents, Themes, DynamicProps } from '@/components/modal/dropdown/model.ts';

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
   * Ширина раскрываемой части
   */
  maxWidth: {
    type: String,
    default: '',
  },
  /**
   * Позиционирование
   */
  placement: {
    type: String,
    validator: (value: string) => Placements.includes(value),
    default: 'bottom-end',
  },

  /**
   * Варианты отображения
   */
  theme: {
    type: String,
    validator: (value: string) => Themes.includes(value),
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
    default: 'dropdown',
    validator: (value: string) => ['dropdown', 'menu'].includes(value),
  },
});

const isOpen = ref(false);
const dropdownRef = ref<InstanceType<typeof Dropdown> | null>(null);

const { b } = useStyle('modal-dropdown');

const activeComponent = computed(() => {
  return props.component === 'dropdown' ? Dropdown : Menu;
});

const dynamicProps = computed(() => {
  const innerProps: DynamicProps = {};

  if (!props.triggers.length) {
    innerProps.shown = isOpen.value;
  }

  return innerProps;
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

defineExpose({ open, close, isOpen });
</script>

<style scoped lang="scss">
.modal-dropdown {
  position: relative;
  display: inline-block;

  &__popper-content {
    width: var(--modal-context-width, 100%);
    max-width: var(--modal-context-max-width, 850px);
  }
}
</style>

<style lang="scss">
.v-popper__popper {
  z-index: 10;
}

.v-popper__inner {
  z-index: 3;
}

.v-popper__arrow-container {
  z-index: 2;
}

.modal-dropdown__block--theme--primary {
  & .v-popper__inner {
    border: 0;
    box-shadow: 0 0 16px 0 color('black', 0.07);
    border-radius: 8px;
    padding: 0;
    background-color: color('white');
  }

  & .v-popper__arrow-container {
    display: none;
  }
}

.modal-dropdown__block--theme--secondary {
  & .v-popper__inner {
    border: 0;
    color: color('white');
    background-color: color('primary-black');
  }

  & .v-popper__arrow-outer,
  & .v-popper__arrow-inner {
    border-color: color('primary-black');
  }
}

.modal-dropdown__block--theme--menu {
  & .v-popper__inner {
    border: 0;
    border-radius: 0 16px 16px 0;
    color: color('white');
    background-color: color(primary-black);
  }

  & .v-popper__arrow-container {
    display: none;
  }
}
</style>
