<template>
  <div :class="b()">
    <p :class="b('title')">{{ title }}</p>

    <div :class="b('deleted-card-info')">
      <slot name="content" />
    </div>

    <div :class="b('buttons')">
      <UiButton
        :class="b('delete-button')"
        :size="BtnSizes.VerySlim"
        icon="delete"
        name="Удалить"
        @click="onDelete"
      />
      <UiButton
        :class="b('cancel-button')"
        :size="BtnSizes.VerySlim"
        :color="BtnColors.GhostLavender"
        name="Отмена"
        @click="onCancel"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';

defineProps<{
  title: string;
}>();

const emits = defineEmits(['delete', 'cancel']);

function onDelete() {
  emits('delete');
}

function onCancel() {
  emits('cancel');
}

const { b } = useStyle('card-delete-modal');
</script>

<style scoped lang="scss">
$block: 'card-delete-modal';

.#{$block} {
  width: 100%;
  display: flex;
  flex-direction: column;

  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
      font-weight: 700;
    }
  }

  &__deleted-card-info {
    margin-top: 16px;
    border-radius: 16px;
    padding: 20px;
    background-color: color(light-grey);
  }

  &__buttons {
    margin-top: 16px;
    display: flex;
    gap: 12px;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__delete-button,
  &__cancel-button {
    max-width: 161px;
    width: 100%;
    height: 46px;
    @include small-desktop {
      max-width: 200px;
      height: 50px;
    }
  }

  &__center {
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__row-text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }
}
</style>
