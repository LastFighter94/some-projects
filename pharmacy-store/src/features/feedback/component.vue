<template>
  <div :class="b(true)">
    <FeatureFeedbackPopupGz
      v-show="isPopupGzOpened"
      @open-jivochat="openJivoChat"
    />

    <FormButton
      v-if="isJivoChatLoaded"
      :style-type="ButtonStyle.FILLED"
      :class="b('main-button', { opened: isPopupGzOpened })"
      @click="onlinePharmacistTrigger"
    >
      <UiIcon
        v-if="isPopupGzOpened"
        :name="IconName.CROSS"
        width="24"
        height="24"
      />
      <UiIcon
        v-else
        :name="IconName.MESSAGE"
        width="24"
        height="24"
        is-filled
      />
      {{ $t('feedback.onlinePharmacist') }}
    </FormButton>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { FeatureFeedbackPopupGz } from '@/features/feedback/popup';
import { useFeedbackStore } from '@/entities/jivochat/store';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

const feedbackStore = useFeedbackStore();
const isPopupGzOpened = ref<boolean>(false);

const isJivoChatLoaded = computed(() => {
  return feedbackStore.isJivochatLoaded;
});

function onlinePharmacistTrigger() {
  if (isDefaultTheme) {
    openJivoChat();
  } else if (isGzTheme) {
    isPopupGzOpened.value = !isPopupGzOpened.value;
  }
}

const openJivoChat = () => {
  if (isJivoChatLoaded.value && window.jivo_api) {
    window.jivo_api.open();
  }
};

const { b } = useStyle('feature-feedback');
</script>

<style scoped lang="scss">
$block: feature-feedback;

.#{$block} {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 4;

  &__main-button {
    @include fontCapture;
    color: color(white-light);
    padding: 8px 12px !important;
    gap: 5px;
    margin-top: 8px;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__main-button {
      background: color(secondary) !important;
      border-radius: 50px;

      @include hover {
        opacity: 0.9;
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__main-button {
      background: color(denim) !important;
      border-radius: 4px;
      transition: background-color 0.2s;

      @include hover {
        background: color(deep-cloudy-blue) !important;
      }

      &--opened {
        @include fontSmall;
      }
    }
  }
}
</style>
