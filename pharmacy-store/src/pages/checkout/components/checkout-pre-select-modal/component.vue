<template>
  <ModalDialog
    :show="show"
    max-width="512px"
    :offset="ModalDialogOffset.medium"
    :border-radius="isGzTheme ? '16px' : '12px'"
    @update:show="emit('close-modal')"
  >
    <template #content>
      <div :class="b(true)">
        <p :class="b('text')">{{ changeTypesText[changeType] }}</p>

        <div :class="b('controls')">
          <FormButton
            :size="ButtonSize.LARGE"
            :style-type="ButtonStyle.FILLED"
            :class="b('save-button')"
            @click="emit('confirm-change')"
          >
            {{ $t('checkout.change') }}
          </FormButton>

          <FormButton
            :size="ButtonSize.LARGE"
            :style-type="isGzTheme ? ButtonStyle.FILLED : ButtonStyle.BORDER"
            :class="b('cancel-button')"
            @click="emit('close-modal')"
          >
            {{ $t('checkout.cancel') }}
          </FormButton>
        </div>
      </div>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { ModalDialog, ModalDialogOffset } from '@/shared/ui/modal/dialog';
import { useStyle } from '@/shared/lib/style';
import {
  ChangeTypeKeys,
  changeTypesText,
} from '@/pages/checkout/components/checkout-pre-select-modal/model';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';

defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  changeType: {
    type: String as PropType<ChangeTypeKeys>,
    required: true,
  },
});

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const emit = defineEmits(['confirm-change', 'close-modal']);
const { b } = useStyle('checkout-pre-select-modal');
</script>

<style scoped lang="scss">
$block: checkout-pre-select-modal;

.#{$block} {
  padding: 28px 0;

  @include tablet {
    padding: 28px 34px;
  }

  &__text {
    @include fontH4Regular;
    line-height: 28px;
    text-align: center;
    margin-bottom: 24px;
  }

  &__controls {
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include tablet {
      justify-content: space-between;
      align-items: center;
      flex-direction: row;
    }
  }

  &__save-button,
  &__cancel-button {
    width: 100%;

    @include tablet {
      width: 176px;
    }
  }

  &__cancel-button {
    border-color: color('red-filled');
    color: color('red-filled');
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__text {
      color: color('mine-shaft');
    }

    &__controls {
      gap: 24px;
    }

    &__cancel-button {
      color: color('red-plus');
      background: color('blue-gray-fon');

      @include hover {
        background: color('silver-haze');
      }
    }
  }
}
</style>
