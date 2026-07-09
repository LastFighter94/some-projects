<template>
  <div :class="b()">
    <SvgFeedbackFormSymbol :class="b('vector', { sent: !!isSent })" />

    <div :class="b('text-block')">
      <template v-if="isSent">
        <h2 :class="b('title')">
          {{ data.successTitle }}
        </h2>

        <p v-if="data.successText" :class="b('text')">
          {{ data.successText }}
        </p>

        <UiButton
          v-if="data.resetButton"
          :size="BtnSizes['52px']"
          :name="data.resetButton"
          :class="b('again-btn')"
        />
      </template>

      <template v-else>
        <h2 :class="b('title')">{{ data.title }}</h2>

        <p v-if="data.text" :class="b('text')">{{ data.text }}</p>
      </template>
    </div>

    <div v-if="!isSent" :class="b('form')">
      <UiTabs
        v-if="data.tabs"
        v-model:active-tab-index="activeTab"
        :class="b('tabs')"
        :tabs="tabLabels"
        usual-text
        variant="primary"
      />
      <div :class="b('user-data')">
        <UiInput
          v-for="(field, i) in fields"
          :key="`${field.name}-${i}`"
          v-model="field.value"
          :label="field.label"
          :placeholder="field.placeholder"
          input-type="text"
          width="100%"
        />
      </div>

      <FormTextarea
        v-if="data.textarea"
        v-model="textarea"
        name="text"
        :rows="12"
        :label="data.textarea.label"
        :placeholder="data.textarea.placeholder"
      />

      <UiButton :size="BtnSizes['52px']" name="Отправить" />

      <p :class="b('note')">
        Нажимая кнопку, я даю
        <span :class="b('note-accent')">
          согласие на обработку персональных данных
        </span>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiInput } from '~/shared/ui/ui-input/input';
import { FormTextarea } from '~/shared/ui/ui-form/textarea';
import { UiButton } from '~/shared/ui/ui-button/button';
import { useStyle } from '~/shared/lib/style.ts';
import type { CallFormData, CallFormField } from './model.ts';
import { UiTabs } from '~/shared/ui/ui-form/tabs';
import SvgFeedbackFormSymbol from '~/shared/ui/svg/etc/SvgFeedbackFormSymbol.vue';

const props = defineProps<{ data: CallFormData }>();

const isSent = ref<boolean>(false);

const defaultFields: (CallFormField & { value: string })[] = [
  { label: 'Имя*', name: 'name', placeholder: 'Введите имя', value: '' },
  { label: 'Email*', name: 'email', placeholder: 'Введите email', value: '' },
];

const textarea = ref<string>('');
const activeTab = ref<number>(0);
const tabLabels = computed(
  () => props.data.tabs?.map((tab) => tab.label) ?? [],
);
const fields = reactive(
  props.data.fields?.map((v) => ({ ...v, value: v.value ?? '' })) ??
    defaultFields,
);

const { b } = useStyle('call-form');
</script>

<style lang="scss" scoped>
$block: call-form;

.#{$block} {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  padding: 24px 30px;
  background-color: color('light-grey');
  border-radius: 32px;
  overflow: hidden;

  @include tablet {
    flex-direction: row;
    padding: 50px;
  }

  @include desktop {
    gap: 75px;
  }

  &__vector {
    position: absolute;
    top: 30px;
    right: -83px;
    width: 307px;
    height: 466px;
    color: color(grey-tab);

    @include tablet {
      top: -16px;
      left: 0;
      right: auto;
      width: auto;
      height: auto;
    }
  }

  &__vector--sent {
    top: 10px;
    left: auto;
    right: -38px;
    width: 211px;
    height: 320px;

    @include small-desktop {
      top: -256px;
      right: 20px;
      width: auto;
      height: auto;
    }

    @include desktop {
      right: 120px;
    }
  }

  &__text-block {
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include tablet {
      gap: 16px;
    }
  }

  &__title {
    @include font(h2);
  }

  &__text {
    max-width: 540px;
    color: color(dark-grey);

    @include font(bodyMed);
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: 16px;

    @include over-desktop {
      min-width: 570px;
    }
  }

  &__user-data {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
    align-items: flex-end;

    @include tablet {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  &__note {
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%;
    color: color('dark-secondary-grey');
  }

  &__note-accent {
    font-weight: 600;
    color: color(amethyst-purple);
  }

  &__again-btn {
    width: 201px;
  }
}
</style>
