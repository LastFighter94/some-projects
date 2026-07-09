<template>
  <div :class="b('mobile-actions-block')">
    <div :class="b('buttons')">
      <UiButton
        v-if="printStore.act"
        :color="BtnColors.Primary"
        name="Подписать акт"
        :class="b('sign-act-btn')"
        :disabled="printStore.isActSigned"
        @click="emit('signActMethod')"
      />

      <UiButton
        :color="BtnColors.Outline"
        icon="svgDownload"
        :width="'fit-content'"
        @click="emit('print')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { usePrintStore } from '~/entities/stores/printStore/store.ts';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';

const emit = defineEmits<{
  (e: 'stepHandler'): void;
  (e: 'print'): void;
  (e: 'signActMethod'): void;
}>();

const printStore = usePrintStore();

const { b } = useStyle('act-info-mobile');
</script>

<style scoped lang="scss">
$block: 'act-info-mobile';

.#{$block} {
  &__mobile-actions-block {
    display: flex;
    width: 100%;
    padding: 12px;
    margin-top: 10px;
    background-color: color('white');
    position: fixed;
    left: 0;
    bottom: 0;
    box-shadow: 0 -6px 10px rgba(0, 0, 0, 0.1);
    border-top-left-radius: 20px;
    border-top-right-radius: 20px;

    @include tablet {
      justify-content: end;
    }

    @include desktop {
      display: none;
    }
  }

  &__buttons {
    display: flex;
    gap: 4px;

    > * {
      flex-shrink: 0;
    }
  }

  &__sign-act-btn {
    @include tablet {
      width: fit-content;
    }
  }
}
</style>
