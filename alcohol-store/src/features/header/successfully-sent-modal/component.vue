<template>
  <div :class="b()">
    <p :class="b('title')">Ваша заявка успешно отправлена</p>
    <p :class="b('text')">
      Наш менеджер свяжется с вами в течение 20 минут для уточнения всех
      вопросов
    </p>
    <UiButton
      :class="b('button')"
      name="Закрыть"
      :size="BtnSizes.VerySlim"
      :color="BtnColors.GhostLavender"
      @click="onClose"
    />
  </div>
</template>

<script setup lang="ts">
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const emits = defineEmits(['close']);

function onClose() {
  emits('close');
}

const { b } = useStyle('successfully-sent-modal');
</script>

<style scoped lang="scss">
$block: 'successfully-sent-modal';

.#{$block} {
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

  &__text {
    margin-top: 8px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__button {
    margin-top: 16px;
    width: 100%;
    height: 46px;

    @include small-desktop {
      margin-top: 20px;
      height: 50px;
    }
  }
}
</style>
