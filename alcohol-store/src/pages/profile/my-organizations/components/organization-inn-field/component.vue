<template>
  <div :class="b()">
    <UiInput
      v-model="inpValue"
      :class="b('inn-input')"
      input-type="text"
      label="ИНН*"
      placeholder="Введите ИНН организации или ИП"
    />

    <div v-if="inpValue && !isAllFieldsVisible" :class="b('content')">
      <p :class="b('text')">
        Не нашли ИНН организации. Вы можете заполнить данные самостоятельно
      </p>

      <ButtonLink
        :class="b('button')"
        name="Заполнить вручную"
        :icon-position="IconPositions.Left"
        icon="svgPlus"
        @click="fillInManually"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiInput } from '~/shared/ui/ui-input/input';
import { ButtonLink } from '~/shared/ui/ui-button/button-link';
import { IconPositions } from '~/shared/ui/ui-button/button-link/model';
import { useStyle } from '~/shared/lib/style';

const inpValue = ref('');

const emits = defineEmits(['fill-in-manually']);

defineProps<{
  isAllFieldsVisible: boolean;
}>();

function fillInManually() {
  emits('fill-in-manually');
}

const { b } = useStyle('organization-inn-field');
</script>

<style scoped lang="scss">
$block: 'organization-inn-field';

.#{$block} {
  position: relative;

  &__inn-input {
    margin-top: 16px;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__content {
    position: absolute;
    background-color: color(white);
    top: 80px;
    z-index: 10;
    padding: 11px 24px;
    border-radius: 16px;
    box-shadow: 0 4px 13px 2px rgba(62, 0, 137, 0.11);
  }

  &__text {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__button {
    margin-top: 8px;

    @include small-desktop {
      margin-top: 10px;
    }
  }
}
</style>
