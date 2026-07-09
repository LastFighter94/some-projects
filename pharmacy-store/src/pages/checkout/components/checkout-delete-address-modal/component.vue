<template>
  <ModalDialog
    :show="show"
    max-width="504px"
    @update:show="emit('close-modal')"
  >
    <template #content>
      <div :class="b(true)">
        <p :class="b('text')">
          {{ $t('checkout.confirmDelete') }} {{ address }}?
        </p>

        <div :class="b('controls')">
          <FormButton
            :size="ButtonSize.LARGE"
            :style-type="ButtonStyle.FILLED"
            :class="b('save-button')"
            @click="emit('confirm-delete')"
          >
            {{ $t('checkout.delete') }}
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
import { ModalDialog } from '@/shared/ui/modal/dialog';
import { useStyle } from '@/shared/lib/style';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';

defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  address: {
    type: String,
    default: '',
  },
});

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const emit = defineEmits(['confirm-delete', 'close-modal']);

const { b } = useStyle('checkout-delete-address-modal');
</script>

<style scoped lang="scss">
$block: checkout-delete-address-modal;

.#{$block} {
  padding: 24px 16px 16px 16px;

  @include tablet {
    padding: 44px 64px;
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
}

.#{$block}--theme--gz {
  .#{$block} {
    &__cancel-button {
      color: color('red-plus');
      background: color('blue-gray-fon');

      @include hover {
        background: color('silver-haze');
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__cancel-button {
      border-color: color('red-filled');
      color: color('red-filled');

      @include hover {
        border-color: color('red-filled');
        color: color('red-filled');
        opacity: 0.7;
      }
    }
  }
}
</style>
