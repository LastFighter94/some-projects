<template>
  <section :class="b(true)">
    <h2 :class="b('title')">Cпрашиваете? Отвечаем.</h2>
    <UiAccordion
      v-for="question in FAQs"
      :key="question.title"
      :is-default-open="false"
      :class="b('accordion')"
    >
      <template #header>
        <h4 :class="b('subtitle')">{{ question.title }}</h4>
      </template>
      <div :class="b('content')" v-html="question.html" />
    </UiAccordion>

    <a
      href="/Договор_ПЛ_36.pdf"
      target="_blank"
      rel="noopener noreferrer"
      :class="b('agreement-link')"
    >
      <UiIcon :name="IconName.LINK" width="18" height="18" />
      Договор об участии в программе лояльности. Находится здесь
    </a>
  </section>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { UiAccordion } from '@/shared/ui/accordion';
import { FAQs } from '@/pages/pravila-programmy/model';
import { IconName, UiIcon } from '@/shared/ui/icon';

const { b } = useStyle('questions-section');
</script>

<style scoped lang="scss">
$block: questions-section;

.#{$block} {
  padding-bottom: 40px;
  max-width: 800px;
  margin: 0 auto;

  &__title {
    @include fontBoldH3;
    line-height: 32px;
    text-align: center;
    color: color(white-light);
    margin-bottom: 12px;

    @include small-desktop {
      @include fontH2;
      line-height: 34px;
    }
  }

  &__subtitle {
    @include fontBoldRegular;
    line-height: 24px;
    color: color(white-light);
  }

  &__content {
    @include fontRegular15;
    line-height: 22px;
    color: color(white-light);

    @include small-desktop {
      @include fontRegular;
      line-height: 24px;
    }
  }

  &__accordion {
    width: 100%;
    max-width: none;
    padding: 0 16px;
    border-top: 1px solid color(white-light, 0.4);
    border-bottom: 1px solid color(white-light, 0.4);
    color: color(white-light);
  }

  :deep(.ui-accordion__header-icon) {
    flex-shrink: 0;
  }

  :deep(.ui-accordion__body) {
    padding: 0 0 10px 8px;
  }

  :deep(a) {
    color: color(primary);
    @include hover {
      color: color(secondary);
    }
  }

  &__agreement-link {
    display: flex;
    gap: 10px;
    margin-top: 16px;
    text-decoration: none;
    color: white !important;
    opacity: 0.5;
    transition: opacity 0.25s;

    @include hover {
      opacity: 0.96;
    }
  }
}
</style>
