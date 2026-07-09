<template>
  <section :class="b(true)">
    <div :class="b('container')">
      <div :class="b('healthy-title')">
        <UiIcon
          :class="b('heart-icon')"
          :name="IconName.HEART"
          width="34"
          height="34"
        />

        Клуб здоровых людей
      </div>

      <h1 :class="b('gradient-title')">Меняйся с нами!</h1>

      <p :class="b('healthy-text')">
        Новая программа лояльности клуба 36,6 – еще больше привилегий постоянным
        покупателям
      </p>
      <p :class="b('toxic-bonus-text')">
        Получите 150 бонусов при создании карты
      </p>
      <p :class="b('toxic-bonus-text')">
        Дарим до 1000 бонусов на День Рождения
      </p>

      <FormButton
        v-if="!isAuthed"
        :style-type="ButtonStyle.FILLED"
        :class="b('toxic-button')"
        @click="emit('openSignInModal')"
      >
        Присоединиться!
      </FormButton>
    </div>
  </section>
</template>

<script setup lang="ts">
import { IconName, UiIcon } from '@/shared/ui/icon';
import { ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';

defineProps({
  isAuthed: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('healthy-people-club-section');
const emit = defineEmits(['openSignInModal']);
</script>

<style scoped lang="scss">
$block: healthy-people-club-section;

.#{$block} {
  padding: 35px 16px 40px 16px;
  display: flex;
  justify-content: center;

  @include tablet {
    padding: 45px 56px 48px 56px;
    background: url('@/static/pravila-programmy/loyalty-club-background.webp')
      85% center / contain no-repeat;
  }

  &__container {
    width: 100%;
    max-width: 1400px;
  }

  &__healthy-title {
    @include fontBoldH4;
    color: color(toxic-green);
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 24px;
  }

  &__gradient-title {
    @include fontBoldH1Little;
    line-height: 41px;
    background: linear-gradient(90deg, #d5e4f2 1.69%, #87b6e4 100%) #87b6e4;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-transform: uppercase;

    @include tablet {
      @include fontLargeH1;
      line-height: 75px;
    }
  }

  &__healthy-text {
    @include fontRegular;
    line-height: 24px;
    color: color(white-light);
    margin-bottom: 4px;

    @include tablet {
      @include fontH4Regular;
      line-height: 24px;
      width: 450px;
      margin-bottom: 16px;
    }
  }

  &__toxic-bonus-text {
    @include fontBoldRegular;
    color: color(toxic-green);
    margin-top: 4px;

    @include tablet {
      @include fontBoldH4;
      margin-top: 12px;
    }
  }

  &__toxic-button {
    @include fontBoldH4;
    line-height: 24px;
    background: color(grass-green) !important;
    width: 100%;
    height: 64px;
    border-radius: 12px;
    margin-top: 24px;

    @include tablet {
      max-width: 280px;
    }
  }
}
</style>
