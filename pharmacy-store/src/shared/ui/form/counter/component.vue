<template>
  <div :class="b(true)">
    <button
      type="button"
      :class="
        b('button', { 'is-loading': isLoading }, true).concat(` ${buttonClass}`)
      "
      :disabled="blockRemoveBtn || isLoading"
      @click="$emit('remove')"
    >
      <UiSpinLoader v-if="isLoading" :size="20" :class="b('loader')" />
      <UiIcon :name="IconName.MINUS" :width="iconWidth" :height="iconHeight" />
    </button>
    <slot>
      <div :class="b('count')">
        <div :class="b('text', true)">{{ text }}</div>
        <div v-if="pricePerItem" :class="b('total')">{{ getPrice }}</div>
      </div>
    </slot>
    <button
      type="button"
      :class="
        b('button', { 'is-loading': isLoading }, true).concat(` ${buttonClass}`)
      "
      :disabled="blockAddBtn || isLoading"
      @click="$emit('add')"
    >
      <UiSpinLoader v-if="isLoading" :size="20" :class="b('loader')" />
      <UiIcon :name="IconName.PLUS" :width="iconWidth" :height="iconHeight" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { formatCurrency } from '@/shared/lib/formatter';

const { b } = useStyle('form-counter');
const props = defineProps({
  text: {
    type: String,
    default: '',
  },
  pricePerItem: {
    type: Number,
    default: 0,
  },
  blockRemoveBtn: {
    type: Boolean,
    default: false,
  },
  blockAddBtn: {
    type: Boolean,
    default: false,
  },
  buttonClass: {
    type: String,
    default: '',
  },
  iconWidth: {
    type: String,
    default: '24',
  },
  iconHeight: {
    type: String,
    default: '24',
  },
  /**
   * Лоадер
   */
  isLoading: {
    type: Boolean,
    default: false,
  },
  /**
   * Показать итоговую сумму или сумму за единицу товара
   */
  showTotalPrice: {
    type: Boolean,
    default: true,
  },
});

const getTextToNum = computed(() => {
  return Number(props.text);
});

const getPrice = computed(() => {
  if (props.showTotalPrice) {
    return formatCurrency(props.pricePerItem * getTextToNum.value);
  }

  return formatCurrency(props.pricePerItem);
});

defineEmits(['add', 'remove']);
</script>

<style scoped lang="scss">
.form-counter {
  display: inline-flex;
  align-items: center;
  color: color(mine-shaft);

  &--theme {
    &--366 {
      @include fontBoldCapture;
      line-height: 20px;
    }
    &--gz {
      @include fontMedSmall;
      background-color: color(blue-gray-fon);
      border-radius: 4px;
      min-width: 127px;
    }
  }

  &__button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    outline: none;
    border: none;
    cursor: pointer;
    user-select: none;
    font-family: inherit;
    position: relative;
    background-color: color(primary);
    color: color(white-light);
    border-radius: 4px;
    transition: background-color 0.3s ease;

    @include hover {
      background-color: color(primary-hover);
    }
    &:disabled {
      background-color: color(grey-whisper);
      cursor: not-allowed;
    }
    &:active:not(:disabled) {
      transform: scale(0.9);
    }
    &--is-loading {
      color: transparent;
      cursor: default;
      pointer-events: none;
    }

    &--theme--366 {
      width: 40px;
      height: 32px;
    }
    &--theme--gz {
      width: 34px;
      height: 34px;
    }
  }

  &__text {
    &--theme--366 {
      padding: 0 8px;
      text-align: center;
    }
    &--theme--gz {
      flex-grow: 1;
      text-align: center;
      padding: 0 12px;
    }
  }

  &__count {
    width: 100%;
  }

  &__total {
    text-align: center;
    @include fontSmall;
    color: color(grey-dim);
    padding: 0 7px;
  }

  &__loader {
    position: absolute;
    color: color(white-light);
  }
}

.background-grey {
  background: color(grey-whisper);
  padding: 8px;
  color: color(mine-shaft);

  @include hover {
    background-color: #d8d8d8;
  }
}
</style>
