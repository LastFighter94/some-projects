<template>
  <div :class="b('')">
    <div :class="b('wrapper')">
      <p :class="b('text')">
        Мы используем файлы cookie, чтобы сделать сайт еще удобнее
      </p>
      <UiButton
        :class="b('button')"
        :size="BtnSizes.VerySlim"
        name="Хорошо"
        @click="onSubmit"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const emits = defineEmits(['submit']);

function onSubmit() {
  emits('submit');
}

const { b } = useStyle('cookie');
</script>

<style scoped lang="scss">
$block: 'cookie';

.#{$block} {
  width: 100%;
  height: 100%;
  position: fixed;
  inset: 0;
  z-index: 10001;
  background-color: color(dark-grey);
  display: flex;
  align-items: flex-end;

  @include small-desktop {
    background-color: unset;
    width: max-content;
    height: max-content;
    position: fixed;
    inset: unset;
    right: 40px;
    bottom: 20px;
  }

  &__wrapper {
    width: 100%;
    background-color: color(white);
    border-radius: 24px 24px 0 0;
    padding: 20px;

    @include small-desktop {
      width: max-content;
      display: flex;
      align-items: center;
      gap: 20px;
      border-radius: 32px;
      padding: 7px 8px 7px 20px;
      box-shadow: 0 4px 13px 2px rgba(62, 0, 137, 0.11);
    }
  }

  &__text {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__button {
    margin-top: 16px;
    width: 100%;
    height: 46px;

    @include small-desktop {
      margin-top: 0;
      width: 179px;
      height: 50px;
    }
  }
}
</style>
