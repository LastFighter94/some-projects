<template>
  <div :class="[b(), { 'favorites-id-menu-select--is-visible': visible }]">
    <div :class="b('select-block-desktop')">
      <p :class="b('title')">
        Редактирование списка
        <SvgIcon :class="b('exit-icon')" name="exit" @click="onExit" />
      </p>

      <div :class="b('delete')" @click="onDelete">
        <SvgIcon :class="b('icon')" name="delete" />
        Удалить список
      </div>

      <div :class="b('edit')" @click="onRename">
        <SvgIcon :class="b('icon')" name="edit" />
        Переименовать
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';

defineProps<{
  visible: boolean;
}>();

const emit = defineEmits<{
  (event: 'delete'): void;
  (event: 'rename'): void;
  (event: 'close'): void;
}>();

function onDelete() {
  emit('delete');
  emit('close');
}

function onRename() {
  emit('rename');
  emit('close');
}

function onExit() {
  emit('close');
}

const { b } = useStyle('favorites-id-menu-select');
</script>

<style scoped lang="scss">
$block: 'favorites-id-menu-select';

.#{$block} {
  display: none;

  &--is-visible {
    background-color: color(dark-grey);
    position: fixed;
    inset: 0;
    z-index: 100001;
    display: flex;
    align-items: flex-end;

    @include small-desktop {
      background-color: unset;
      position: unset;
    }
  }

  &__title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 20px 16px 20px;
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      display: none;
    }
  }

  &__select-block-desktop {
    background-color: color(white);
    width: 100%;
    border-radius: 24px 24px 0 0;

    @include small-desktop {
      width: unset;
      position: absolute;
      top: 43px;
      right: 0;
      z-index: 1000;
      border-radius: 16px;
      box-shadow: 0 4px 13px 2px rgba(62, 0, 137, 0.11);
      background-color: color(white);
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
  }

  &__delete,
  &__edit {
    display: flex;
    align-items: center;
    gap: 4px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
    }

    @include hover {
      background-color: color(lite-violet-low);
    }
  }

  &__delete {
    padding: 11px 20px;

    @include small-desktop {
      padding: 16px 24px 11px 24px;
    }
  }

  &__edit {
    padding: 11px 20px;

    @include small-desktop {
      padding: 11px 24px 16px 24px;
    }
  }
}
</style>
