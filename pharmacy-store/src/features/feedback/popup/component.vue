<template>
  <div :class="b(true)">
    <FormButton
      :style-type="ButtonStyle.FILLED"
      :class="b('button')"
      @click="emit('open-jivochat')"
    >
      {{ $t('feedback.onlinePharmacist') }}
    </FormButton>

    <FormButton
      v-if="isFeedbackLoaded"
      :style-type="ButtonStyle.FILLED"
      :class="b('button')"
      @click="openFeedback"
    >
      {{ $t('feedback.websiteReview') }}
    </FormButton>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useFeedbackStore } from '@/entities/jivochat/store';

const feedbackStore = useFeedbackStore();

const isFeedbackLoaded = computed(() => {
  return feedbackStore.isFeedbackLoaded;
});

const openFeedback = () => {
  if (isFeedbackLoaded.value && window.UXS) {
    window.UXS.sendEvent('openFeedback');
  }
};

const emit = defineEmits(['open-jivochat']);

const { b } = useStyle('feature-feedback-popup');
</script>

<style scoped lang="scss">
$block: feature-feedback-popup;

.#{$block} {
  padding: 8px;
  background: color(white-light);
  border-radius: 4px;
  box-shadow: 0 14px 25px 0 rgba(0, 0, 0, 0.16);
  display: flex;
  flex-direction: column;
  gap: 8px;

  &__button {
    @include fontMedCapture;
    padding: 9px 15px !important;

    &:first-child {
      background: color(denim) !important;

      @include hover {
        opacity: 0.9;
      }
    }
  }
}
</style>
