<template>
  <ModalDialog
    :show="show"
    :is-fullscreen="{ mobile: true }"
    :offset="ModalDialogOffset.none"
    :max-width="isDefaultTheme ? '592px' : '650px'"
    @update:show="emit('update:show', $event)"
  >
    <template #content>
      <div :class="b(true)">
        <div :class="b('title')">
          {{ $t('profile.deleteConfirm') }}
        </div>

        <div :class="b('subtitle')">
          {{ $t('profile.sureDelete') }}
        </div>

        <p :class="b('regular-text')">
          {{ $t('profile.whenAgreeDelete') }}
        </p>

        <ul :class="b('list-items')">
          <li :class="b('reg-list-item')">
            {{ $t('profile.accWillBeDelete') }}
          </li>
          <li :class="b('reg-list-item')">
            {{ $t('profile.cardWillBeBlocked') }}
          </li>
        </ul>

        <div :class="b('buttons-container')">
          <FormButton
            :block="true"
            :class="b('delete-button')"
            :style-type="
              isDefaultTheme ? ButtonStyle.SECONDARY : ButtonStyle.FILLED
            "
            :size="isDefaultTheme ? ButtonSize.MEDIUM : ButtonSize.EXTRA_SMALL"
            @click="deleteAccount"
          >
            {{ $t('profile.deleteAccount') }}
          </FormButton>

          <FormButton
            :block="true"
            :class="b('cancel-button')"
            :size="isDefaultTheme ? ButtonSize.MEDIUM : ButtonSize.EXTRA_SMALL"
            @click="hideModal"
          >
            {{ $t('profile.cancel') }}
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
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';

defineProps({
  show: {
    type: Boolean,
    default: false,
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

function hideModal() {
  emit('update:show', false);
}

function deleteAccount() {
  emit('deleteAccount', false);
}

const emit = defineEmits(['update:show', 'deleteAccount']);
const { b } = useStyle('profile-delete-modal');
</script>

<style scoped lang="scss">
$block: profile-delete-modal;

.#{$block} {
  &__subtitle {
    @include fontBoldRegular;
    line-height: 24px;
    margin-bottom: 20px;
  }

  &__list-items {
    padding-left: 20px;
    list-style-type: none;
  }

  &__reg-list-item {
    @include fontRegular;
    position: relative;
    line-height: 24px;
    color: color(black-dark);
    margin-bottom: 10px;

    &:last-child {
      margin-bottom: 0;
    }

    &:before {
      content: '·';
      color: color(primary);
      width: 4px;
      height: 4px;
      display: flex;
      position: relative;
      top: 4px;
      left: -20px;
      font-size: 68px;
    }
  }
}

.#{$block}--theme--366 {
  padding: 34px 44px 44px 44px;

  .#{$block} {
    &__title {
      @include fontBoldH3;
      line-height: 32px;
      margin-bottom: 20px;
    }

    &__regular-text {
      @include fontRegular;
      line-height: 24px;
      margin-bottom: 20px;
    }

    &__buttons-container {
      display: flex;
      gap: 24px;
      align-items: center;
      margin-top: 32px;
      flex-direction: column;

      @include tablet {
        flex-direction: row;
      }
    }

    &__delete-button {
      color: color(lava);
    }

    &__reg-list-item {
      &:before {
        top: 0;
      }
    }
  }
}

.#{$block}--theme--gz {
  padding: 22px 32px 32px 32px;

  .#{$block} {
    &__title {
      @include fontBoldH1Little;
      line-height: 38px;
      margin-bottom: 20px;
    }

    &__regular-text {
      @include fontRegular;
      line-height: 24px;
      margin-bottom: 20px;
    }

    &__buttons-container {
      display: flex;
      gap: 24px;
      align-items: center;
      margin-top: 22px;
      flex-direction: column;

      @include tablet {
        flex-direction: row;
      }
    }

    &__cancel-button,
    &__delete-button {
      border-radius: 8px;
    }

    &__delete-button {
      &:hover {
        background-color: color(grey-concrete);
        color: color(lava);
        opacity: 0.75;
        border: 1px solid color(primary);
        height: 38px;
      }
    }
  }
}
</style>
