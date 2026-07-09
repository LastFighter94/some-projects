<template>
  <div :class="b(true)">
    <p :class="b('description')">
      Мы используем файлы cookie для вашего удобства пользования сайтом.
      <NuxtLink :class="b('link')" to="/cookie">Подробнее</NuxtLink>
    </p>
    <FormButton
      :class="b('action')"
      :size="ButtonSize.SMALL"
      @click="emit('accept')"
    >
      Спасибо, понятно
    </FormButton>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';

const emit = defineEmits(['accept']);

const { b } = useStyle('cookie-modal');
</script>

<style scoped lang="scss">
$block: 'cookie-modal';

.#{$block} {
  position: fixed;
  z-index: 100;
  width: 100%;
  right: 0;
  bottom: 0;

  @include tablet {
    border-radius: 4px;
    right: 20px;
    bottom: 80px;
  }

  &__description {
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
    margin-bottom: 12px;
  }

  &__action {
    font-size: 14px;
    line-height: 20px;
    font-weight: 600;
  }
}

.#{$block}--theme--gz {
  padding: 16px;
  background-color: color(primary);
  display: flex;
  align-items: center;
  flex-direction: column;

  @include tablet {
    width: 292px;
  }

  .#{$block} {
    &__description {
      color: color(white-light);
    }

    &__link {
      color: color(white-light);
    }

    &__action {
      color: color(primary);
      background: color(alabaster);
      padding: 6px 20px;
      width: max-content;
      border-radius: 0;
      font-size: 14px;
      line-height: 20px;
      font-weight: 600;
    }
  }
}

.#{$block}--theme--366 {
  padding: 16px 24px;
  background: color(grey-whisper);
  text-align: center;

  @include tablet {
    width: 312px;
  }

  .#{$block} {
    &__link {
      color: color(primary);
    }

    &__action {
      padding: 6px 20px;
    }
  }
}
</style>
