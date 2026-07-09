<template>
  <div :class="b(true)">
    <div :class="b('flex-block')">
      <SvgIcon :name="fileType === 'doc' ? 'fileDoc' : 'fileImg'" />
      <div>
        <section :class="b('select-doc-section-text')">
          <span
            :class="b('select-doc-section-text', { amethystPurple: true })"
            v-text="fileType === 'doc' ? 'Выберите резюме' : 'Выберите фото'"
          />
          <span :class="b('select-doc-section-text', { invisible: true })">
            &nbsp;или перетащите его сюда
          </span>
        </section>

        <section :class="b('files-count-and-format-section-text')">
          <span v-if="multiple && multiple > 1">
            Можно выбрать не более {{ multiple }} файлов
          </span>
          <div :class="b('format-section')">
            Формат:
            <span v-for="(aFormat, index) in allowedFormats" :key="index">
              {{ aFormat
              }}<span v-if="index !== allowedFormats.length - 1">,</span>
            </span>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import type { ButtonFilesAddProps } from '~/shared/ui/ui-button/button-files-add/model.ts';
import { SvgIcon } from '~/shared/ui/svg';

defineProps<ButtonFilesAddProps>();

const { b } = useStyle('button-files-add');
</script>

<style lang="scss" scoped>
$block: button-files-add;

.#{$block} {
  display: flex;
  width: 335px;
  padding: 16px;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  border-radius: 16px;
  border: 1px dashed color('amethyst-purple');
  background: color('soft-violet');
  color: color('dark-grey');
  font-family: Manrope, sans-serif;

  @include tablet {
    width: 452px;
    padding: 16px 24px;
  }

  &__flex-block {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    align-self: stretch;
  }

  &__select-doc-section-text {
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      font-style: normal;
      font-weight: 600;
      line-height: 140%; /* 22.4px */
    }

    &--amethystPurple {
      color: color('amethyst-purple');
    }

    &--invisible {
      display: none;

      @include tablet {
        display: inline-block;
      }
    }
  }

  &__files-count-and-format-section-text {
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
  }

  &__format-section {
    display: flex;
    gap: 2px;
  }
}
</style>
