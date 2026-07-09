<template>
  <ModalDialog :show="show" clean-content @update:show="onShow">
    <template #header>
      <div :class="b('header')">{{ title }}</div>
    </template>
    <template #content>
      <ul :class="b('list')">
        <li
          v-for="(option, index) in options"
          :key="index"
          :class="b('option', { active: isActive(option) })"
          @click="onSelect(option)"
        >
          {{ getLabel(option) }}
          <SvgIcon v-if="isActive(option)" name="checkmark" />
        </li>
      </ul>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts" generic="U extends ModalDialogDropdownGeneric">
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style.ts';
import type { ModalDialogDropdownGeneric } from './model.ts';

defineProps<{ title: string; options: U[] }>();
defineModel<boolean>('show');
const select = defineModel<U>('select');
const emits = defineEmits<{
  (e: 'update:show', show: boolean): void;
  (e: 'update:select', select: U): void;
}>();

function getLabel(option: U) {
  if (typeof option !== 'object' || !option) return option;

  if ('label' in option && option.label) return option.label;

  return option;
}

function isActive(option: U) {
  if (typeof option !== 'object' || !option) return select.value === option;

  const selectValue =
    typeof select.value === 'object' ? select.value.value : select.value;

  return selectValue === option.value;
}

function onShow(show: boolean) {
  emits('update:show', show);
}

function onSelect(option: U) {
  emits('update:select', option);
}

const { b } = useStyle('modal-dialog-dropdown');
</script>

<style scoped lang="scss">
$block: modal-dialog-dropdown;

.#{$block} {
  &__header {
    padding: 20px 45px 16px 20px;
    background-color: color(white);
    border-radius: 24px 24px 0 0;

    @include font(h4);
  }

  &__list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  &__option {
    display: flex;
    padding: 11px 20px;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;

    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%;

    &--active {
      background-color: color('soft-violet');
      color: color('amethyst-purple');
    }
  }
}
</style>
