<template>
  <div :class="b('desktop-actions-block')">
    <div :class="b('header')">
      <SvgIcon
        name="svgArrowLeft"
        width="26px"
        height="26px"
        @click="emit('stepHandler')"
      />

      <SvgIcon :name="'svgLogo'" />
    </div>

    <p :class="b('bold-text')">
      {{ title }}
    </p>

    <div v-if="subscription">Подписка №{{ subscription.id }}</div>

    <div v-if="client">
      Клиент: {{ client?.firstName ? getFullName(client) : '...' }}
    </div>

    <div :class="b('buttons')">
      <UiButton
        :color="BtnColors.Outline"
        name="Скачать"
        icon="svgDownload"
        @click="emit('print')"
      />

      <UiButton
        v-if="printStore.act"
        :color="BtnColors.Primary"
        name="Подписать акт"
        :disabled="printStore.isActSigned"
        @click="emit('signActMethod')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { getFullName } from '~/shared/lib/glob-functions.ts';
import { useStyle } from '~/shared/lib/style.ts';
import { usePrintStore } from '~/entities/stores/printStore/store.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';

const emit = defineEmits<{
  (e: 'stepHandler'): void;
  (e: 'print'): void;
  (e: 'signActMethod'): void;
}>();

const printStore = usePrintStore();

const { subscription } = printStore;
const { client } = printStore;

defineProps<{
  title: string;
}>();

const { b } = useStyle('act-info-desktop');
</script>

<style scoped lang="scss">
$block: 'act-info-desktop';

.#{$block} {
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%; /* 22.4px */
  letter-spacing: 0.12px;
  color: color('base-secondary');

  &__bold-text {
    color: color('base-color');
    font-weight: 600;
  }

  &__desktop-actions-block {
    display: none;

    @include desktop {
      display: flex;
      flex-direction: column;
      width: 300px;
      background-color: color('white');
      height: 100vh;
      position: fixed;
      left: 0;
      top: 0;
      padding: 20px;
      gap: 12px;
    }
  }

  &__header {
    display: flex;
    gap: 12px;
    align-items: center;
    margin-bottom: 12px;

    @include hover {
      cursor: pointer;
    }
  }

  &__buttons {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
}
</style>
