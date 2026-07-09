<template>
  <div :class="b()">
    <h1 :class="b('title')">{{ title }}</h1>
    <div :class="b('input-block')">
      <UiInput
        :class="b('input')"
        width="100%"
        input-type="text"
        label="Прямой ссылкой"
        :model-value="currentLink"
        success-text="Ссылка скопирована"
        :success="alertVisible"
      />
      <SvgIcon :class="b('icon-copy')" name="copy" @click="copyLink" />
    </div>
    <div :class="b('social-wrapper')">
      <p :class="b('text')">Или через социальные сети</p>

      <div :class="b('socials')">
        <img
          v-for="img in socialImages"
          :key="img.id"
          :class="b('logos')"
          :src="img.imageUrl"
          alt="social logos"
        />
      </div>
    </div>
    <div v-if="alertVisible" :class="b('alert-block')">
      <UiAlert :class="b('alert')" text="Ссылка скопирована" icon />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { UiAlert } from '~/shared/ui/alert';
import { UiInput } from '~/shared/ui/ui-input/input';
import type { ISocialShareData } from '~/features/social-share-modal/model';
import { useStyle } from '~/shared/lib/style';
import { copyToClipboard } from '~/shared/lib/copyText.ts';

defineProps<{
  socialImages: ISocialShareData[];
  title: string;
}>();

const currentLink = ref('');
const alertVisible = ref(false);

onMounted(() => {
  currentLink.value = window.location.href;
});

function copyLink() {
  copyToClipboard(currentLink.value);
}

const { b } = useStyle('social-share-modal');
</script>

<style scoped lang="scss">
$block: 'social-share-modal';

.#{$block} {
  width: 100%;
  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include tablet {
      font-size: 24px;
      font-weight: 700;
    }
  }

  &__input-block {
    position: relative;
  }

  &__icon-copy {
    position: absolute;
    right: 16px;
    top: 39px;
    cursor: pointer;
  }

  &__input {
    margin-top: 16px;

    @include tablet {
      margin-top: 20px;
    }
  }

  &__social-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__text {
    color: color(dark-grey);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;
    margin-top: 20px;

    @include tablet {
      margin-top: 24px;
    }
  }

  &__socials {
    display: flex;
    gap: 8px;
    margin-top: 12px;

    @include tablet {
      gap: 12px;
      margin-top: 16px;
    }
  }

  &__logos {
    width: 48px;
    height: 48px;
    cursor: pointer;
  }

  &__alert {
    position: absolute;
    width: 92% !important;
    top: 116px;
    right: 16px;
    left: 16px;
  }

  &__alert-block {
    position: fixed;
    inset: 0;
    width: 100%;
    min-height: 100vh;
    background-color: color(dark-grey);
    z-index: 1000;

    @include small-desktop {
      display: none;
    }
  }
}
</style>
