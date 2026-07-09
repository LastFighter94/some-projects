<template>
  <div :class="b()">
    <p :class="b('title')">Удалить фото профиля?</p>
    <div :class="b('buttons')">
      <UiButton
        :class="b('delete-button')"
        name="Да, удалить"
        :size="BtnSizes.VerySlim"
        @click="onDelete"
      />
      <UiButton
        :class="b('cancel-button')"
        name="Отмена"
        :size="BtnSizes.VerySlim"
        :color="BtnColors.GhostLavender"
        @click="onCancel"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const emits = defineEmits<{
  (event: 'delete', value: boolean): void;
  (event: 'cancel', value: boolean): void;
}>();

function onDelete() {
  emits('delete', true);
}

function onCancel() {
  emits('cancel', true);
}

const { b } = useStyle('delete-profile-image-modal');
</script>

<style scoped lang="scss">
$block: 'delete-profile-image-modal';

.#{$block} {
  width: 100%;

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

  &__buttons {
    margin-top: 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__delete-button,
  &__cancel-button {
    min-width: 161.5px;
    height: 46px;

    @include small-desktop {
      width: 100%;
      max-width: 200px;
      min-width: unset;
      height: 50px;
    }
  }
}
</style>
