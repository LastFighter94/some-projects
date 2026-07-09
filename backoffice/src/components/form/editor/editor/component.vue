<template>
  <div
    :class="b({ 'has-error': hasError, disabled })"
    :style="`--editor-max-height: ${maxHeight};`"
    :id="`editor-block-${toolbarId}`"
  >
    <div :class="b('header')">
      <formLabel
        v-if="label"
        :label="label"
        :class="b('label')"
        :tooltip-text="tooltipText"
        :is-required="isRequired"
      />

      <div v-if="!disabled" :class="b('switcher')">
        <div
          @click="onClickMode(modeValues.html)"
          :class="b('switcher-item', { active: activeMode === modeValues.html })"
        >
          Html
        </div>

        <div
          @click="onClickMode(modeValues.zoom)"
          :class="b('switcher-item', { active: activeMode === modeValues.zoom })"
        >
          Zoom
        </div>
      </div>
    </div>

    <QuillEditor
      theme="snow"
      ref="editorRef"
      :toolbar="`#my-toolbar-${toolbarId}`"
      @ready="onReady"
      @paste="onPaste"
      placeholder="Введите текст"
      :read-only="disabled"
      :content="value"
      :modules="modules"
      content-type="delta"
      :options="{ bounds: `#editor-block-${toolbarId}` }"
      @keydown="checkLength"
      @update:content="onUpdate"
    >
      <template #toolbar>
        <div :id="`my-toolbar-${toolbarId}`" :class="b('toolbar-row')">
          <div :class="b('toolbar-items')">
            <button
              :class="b('custom-button-undo')"
              type="button"
              @click="onClickUndo"
            >
              <uiIcon
                name="reply"
              />
            </button>

            <button
              :class="b('custom-button-redo')"
              type="button"
              @click="onClickRedo"
            >
              <uiIcon
                name="reply"
              />
            </button>

            <div :class="b('separator')" />

            <select class="ql-header">
              <option selected />
              <option value="1" />
              <option value="2" />
              <option value="3" />
              <option value="4" />
            </select>

            <button class="ql-bold" type="button" />
            <button class="ql-italic" type="button" />
            <button class="ql-underline" type="button" />
            <button class="ql-strike" type="button" />
            <button class="ql-list" value="ordered" type="button" />
            <button class="ql-list" value="bullet" type="button" />

            <div :class="b('separator')" />

            <button class="ql-link" type="button" value="link" />
            <button class="ql-image" type="button" value="image" />

          </div>
        </div>
      </template>
    </QuillEditor>

    <div v-if="maxlength" :class="b('max-length')">
      {{ leftSymbols }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import { QuillEditor } from '@vueup/vue-quill';
// @ts-ignore
import ImageUploader from 'quill-image-uploader';
import { useStyle } from '@/utils/style.ts';
import { FormEditorEvents, FormEditorValue, modeValues } from '../model';
import { declOfNum, id } from '@/helpers';
import { uiIcon } from '@/components/ui/icon';
import { formLabel } from '@/components/form/label';
import { RuleItem } from '@/utils/validations';

import '@vueup/vue-quill/dist/vue-quill.snow.css';

const emit = defineEmits(Object.values(FormEditorEvents));

const props = defineProps({
  activeMode: {
    type: String,
    default: modeValues.html,
    validator: (val: modeValues) => Object.values(modeValues).includes(val),
  },

  value: {
    type: [String, Object] as PropType<FormEditorValue>,
    default: undefined,
  },

  label: {
    type: String,
    default: '',
  },

  tooltipText: {
    type: String,
    default: '',
  },

  /**
   * Максимальная высота
   */
  maxHeight: {
    type: String,
    default: '124px',
  },
  /**
   * Максимальное кол-во символов
   */
  maxlength: {
    type: Number,
    default: undefined,
  },
  /**
   * Есть ли ошибка
   */
  hasError: {
    type: Boolean,
    default: false,
  },
  /**
   * Заблокировать
   */
  disabled: {
    type: Boolean,
    default: false,
  },
  /**
   * Список правил
   */
  rules: {
    type: Array as PropType<RuleItem>,
    default: () => [],
  },

  asyncUploadImage: {
    type: Function as PropType<(file: File) => Promise<string | null>>,
    default: null,
  },
});

const toolbarId = id();

const { b } = useStyle('editor');

const editor = ref(null);

const editorRef = ref<InstanceType<typeof QuillEditor> | null>(null);

const modules = [
  {
    name: 'imageUploader',
    module: ImageUploader,
    options: {
      upload: (file: File) => {
        return props.asyncUploadImage(file);
      },
    },
  },
];

const isRequired = computed((): boolean => {
  if (!Array.isArray(props.rules)) {
    return false;
  }

  return props.rules.includes('required');
});

const leftSymbols = computed(() => {
  if (!props.maxlength) {
    return '0';
  }

  const quill = editorRef.value?.getQuill();

  if (!quill) {
    return '0';
  }

  let left = props.maxlength - quill.getLength() + 1;

  if (left < 0) {
    left = 0;
  }

  // хак чтоб computed начал динамически обновляться
  if (props.value) {
    left += 1;
    left -= 1;
  }

  return `${declOfNum(left, ['Остался:', 'Осталось:', 'Осталось:'])} ${left} ${declOfNum(left, ['символ', 'символа', 'символов'])}`;
});

function onReady(event: any) {
  editor.value = event;
}

function onPaste(event: any) {
  const quill = editorRef.value?.getQuill();
  const isLinkPasteHide = (quill.container as HTMLDivElement).querySelector('.ql-editing')?.classList.contains('ql-hidden') ?? true;

  if (!isLinkPasteHide) {
    return;
  }

  event.preventDefault();
  const text = (event.clipboardData).getData('text/plain');

  if (quill) {
    const range = quill.selection;
    if (range) {
      quill.insertText(range.savedRange.index, text);
      quill.setSelection(range.savedRange.index + text.length);
    }
  }
}

function onClickUndo() {
  // @ts-ignore-next-line
  editor.value?.history?.undo();
}

function onClickRedo() {
  // @ts-ignore-next-line
  editor.value?.history?.redo();
}

function onClickMode(value: modeValues) {
  emit(FormEditorEvents.updateActiveMode, value);
}

function onUpdate(value: string) {
  emit(FormEditorEvents.updateValue, value);
}

function checkLength(e: KeyboardEvent) {
  if (!props.maxlength) {
    return;
  }

  const quill = editorRef.value?.getQuill();

  if (!quill) {
    return;
  }

  if (e.key === 'Backspace' || (e.key === 'a' && e.metaKey)) {
    return;
  }

  if (quill.getLength() > props.maxlength) {
    e.preventDefault();
  }
}

defineExpose({ editorRef });
</script>

<style scoped lang="scss">
.editor {
  position: relative;

  &__custom-button-undo {
    margin-right: 8px !important;
  }

  &__custom-button-redo {
    transform: scale(-1, 1);
  }

  &__separator {
    margin: 0 12px;
    width: 1px;
    height: 24px;
    background-color: color('secondary-gray-2');
    float: left;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  &__switcher {
    display: flex;
    grid-column-gap: 16px;
    margin-left: auto;
  }

  &__switcher-item {
    @include font12;
    cursor: pointer;
    color: color('secondary-gray-4');

    &--active {
      color: color('primary-blue');
      border-bottom: 2px solid color('primary-blue');
    }

    //&:first-child {
    //  margin-right: 16px;
    //}
  }

  &__toolbar-row {
    display: flex !important;
    flex-direction: row;
    justify-content: space-between;
  }

  &__toolbar-items {
    width: 520px;
  }

  &__max-length {
    color: color('secondary-gray-4');
    text-align: right;
  }
}
</style>

<style lang="scss">
.ql-container {
  height: var(--editor-max-height);
}

.ql-toolbar.ql-snow {
  border-radius: 8px;
  border: 1px solid color('secondary-gray-2');
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  background: color('white');
}

.ql-snow.ql-toolbar button {
  padding: 0;
  margin: 0;
}

.ql-snow.ql-toolbar button:hover {
  background: none;
}

.ql-toolbar.ql-snow {
  padding: 12px 16px;
}

.ql-container.ql-snow {
  border-radius: 8px;
  border-top-right-radius: 0;
  border-top-left-radius: 0;
  background: color('white');
}

.ql-container {
  font-family: inherit;
}

.ql-editor.ql-blank::before {
  @include font16;

  color: color('secondary-gray-4');
}

.ql-editor {
  @include font16;
}

.ql-bold, .ql-italic, .ql-underline, .ql-strike,
.ql-list, .ql-link
{
  position: relative;

  & svg {
    display: none;
  }
}

//.ql-italic, .ql-underline, .ql-strike, .ql-list[value="ordered"], .ql-list[value="bullet"] {
//  margin-left: 24px !important;
//}

//.ql-bold {
//  margin-left: 16px !important;
//}

.ql-bold::after {
  @include fontBold16;

  content: 'B';
}

.ql-italic::after {
  @include fontSemi16;

  content: '/';
}

.ql-underline::after {
  @include font16;

  content: 'U';
  text-decoration: underline;
}

.ql-strike::after {
  @include font16;

  content: 'S';
  text-decoration-line: line-through;
}

.ql-list[value="ordered"]::after {
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  background-image: url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMjAnIGhlaWdodD0nMjAnIHZpZXdCb3g9JzAgMCAyMCAyMCcgZmlsbD0nbm9uZScgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48cGF0aCBkPSdNNi42MjM3NSA2SDE3TTYuNjIzNzUgMTRIMTdNMy4wMjI0MiA2SDMuMDM0NDJNNi42MjM3NSA5Ljc2NDcxSDE3TTMuMDIyNDIgOS43NjQ3MUwzLjAzNDQyIDkuNzY0NzFNMyAxNEgzLjAyMjQyJyBzdHJva2U9JyMyQjJDNDAnIHN0cm9rZS13aWR0aD0nMicgc3Ryb2tlLWxpbmVjYXA9J3JvdW5kJyBzdHJva2UtbGluZWpvaW49J3JvdW5kJy8+PC9zdmc+Cg==");
  top: 1px;
  left: 5px;
}

.ql-list[value="bullet"]::after {
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  background-image: url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMjAnIGhlaWdodD0nMjAnIHZpZXdCb3g9JzAgMCAyMCAyMCcgZmlsbD0nbm9uZScgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48cGF0aCBmaWxsLXJ1bGU9J2V2ZW5vZGQnIGNsaXAtcnVsZT0nZXZlbm9kZCcgZD0nTTMgNUMzIDQuNzM0NzggMy4xMDUzNiA0LjQ4MDQzIDMuMjkyODkgNC4yOTI4OUMzLjQ4MDQzIDQuMTA1MzYgMy43MzQ3OCA0IDQgNEgxNkMxNi4yNjUyIDQgMTYuNTE5NiA0LjEwNTM2IDE2LjcwNzEgNC4yOTI4OUMxNi44OTQ2IDQuNDgwNDMgMTcgNC43MzQ3OCAxNyA1QzE3IDUuMjY1MjIgMTYuODk0NiA1LjUxOTU3IDE2LjcwNzEgNS43MDcxMUMxNi41MTk2IDUuODk0NjQgMTYuMjY1MiA2IDE2IDZINEMzLjczNDc4IDYgMy40ODA0MyA1Ljg5NDY0IDMuMjkyODkgNS43MDcxMUMzLjEwNTM2IDUuNTE5NTcgMyA1LjI2NTIyIDMgNVpNMyAxMEMzIDkuNzM0NzggMy4xMDUzNiA5LjQ4MDQzIDMuMjkyODkgOS4yOTI4OUMzLjQ4MDQzIDkuMTA1MzYgMy43MzQ3OCA5IDQgOUgxNkMxNi4yNjUyIDkgMTYuNTE5NiA5LjEwNTM2IDE2LjcwNzEgOS4yOTI4OUMxNi44OTQ2IDkuNDgwNDMgMTcgOS43MzQ3OCAxNyAxMEMxNyAxMC4yNjUyIDE2Ljg5NDYgMTAuNTE5NiAxNi43MDcxIDEwLjcwNzFDMTYuNTE5NiAxMC44OTQ2IDE2LjI2NTIgMTEgMTYgMTFINEMzLjczNDc4IDExIDMuNDgwNDMgMTAuODk0NiAzLjI5Mjg5IDEwLjcwNzFDMy4xMDUzNiAxMC41MTk2IDMgMTAuMjY1MiAzIDEwWk0zIDE1QzMgMTQuNzM0OCAzLjEwNTM2IDE0LjQ4MDQgMy4yOTI4OSAxNC4yOTI5QzMuNDgwNDMgMTQuMTA1NCAzLjczNDc4IDE0IDQgMTRIMTBDMTAuMjY1MiAxNCAxMC41MTk2IDE0LjEwNTQgMTAuNzA3MSAxNC4yOTI5QzEwLjg5NDYgMTQuNDgwNCAxMSAxNC43MzQ4IDExIDE1QzExIDE1LjI2NTIgMTAuODk0NiAxNS41MTk2IDEwLjcwNzEgMTUuNzA3MUMxMC41MTk2IDE1Ljg5NDYgMTAuMjY1MiAxNiAxMCAxNkg0QzMuNzM0NzggMTYgMy40ODA0MyAxNS44OTQ2IDMuMjkyODkgMTUuNzA3MUMzLjEwNTM2IDE1LjUxOTYgMyAxNS4yNjUyIDMgMTVaJyBmaWxsPScjMkIyQzQwJy8+PC9zdmc+Cg==");
  top: 1px;
  left: 5px;
}

.ql-link::after {
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  background-image: url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMjAnIGhlaWdodD0nMjAnIHZpZXdCb3g9JzAgMCAyMCAyMCcgZmlsbD0nbm9uZScgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48cGF0aCBkPSdNMTEuNTIzMyA4LjQ3NjY2QzEwLjg5ODIgNy44NTE3NiAxMC4wNTA1IDcuNTAwNzEgOS4xNjY2MSA3LjUwMDcxQzguMjgyNzMgNy41MDA3MSA3LjQzNTA0IDcuODUxNzYgNi44MDk5NSA4LjQ3NjY2TDMuNDc2NjEgMTEuODFDMy4xNTgyNCAxMi4xMTc1IDIuOTA0MyAxMi40ODUzIDIuNzI5NjEgMTIuODkyQzIuNTU0OTEgMTMuMjk4NyAyLjQ2Mjk2IDEzLjczNjEgMi40NTkxMSAxNC4xNzg3QzIuNDU1MjYgMTQuNjIxMyAyLjUzOTYgMTUuMDYwMiAyLjcwNzIxIDE1LjQ2OThDMi44NzQ4MSAxNS44Nzk1IDMuMTIyMzIgMTYuMjUxNyAzLjQzNTI5IDE2LjU2NDZDMy43NDgyNyAxNi44Nzc2IDQuMTIwNDQgMTcuMTI1MSA0LjUzMDEgMTcuMjkyN0M0LjkzOTc1IDE3LjQ2MDMgNS4zNzg2OCAxNy41NDQ3IDUuODIxMjggMTcuNTQwOEM2LjI2Mzg4IDE3LjUzNyA2LjcwMTI4IDE3LjQ0NSA3LjEwNzk2IDE3LjI3MDNDNy41MTQ2NCAxNy4wOTU2IDcuODgyNDYgMTYuODQxNyA4LjE4OTk1IDE2LjUyMzNMOS4xMDgyOCAxNS42MDU4TTguNDc2NjEgMTEuNTIzM0M5LjEwMTcgMTIuMTQ4MiA5Ljk0OTQgMTIuNDk5MyAxMC44MzMzIDEyLjQ5OTNDMTEuNzE3MiAxMi40OTkzIDEyLjU2NDkgMTIuMTQ4MiAxMy4xODk5IDExLjUyMzNMMTYuNTIzMyA4LjE4OTk5QzE3LjEzMDUgNy41NjEzMiAxNy40NjY1IDYuNzE5MzEgMTcuNDU4OSA1Ljg0NTMyQzE3LjQ1MTMgNC45NzEzMyAxNy4xMDA3IDQuMTM1MjkgMTYuNDgyNyAzLjUxNzI3QzE1Ljg2NDYgMi44OTkyNCAxNS4wMjg2IDIuNTQ4NjggMTQuMTU0NiAyLjU0MTA4QzEzLjI4MDYgMi41MzM0OSAxMi40Mzg2IDIuODY5NDcgMTEuODA5OSAzLjQ3NjY2TDEwLjg5MzMgNC4zOTMzMycgc3Ryb2tlPScjMkIyQzQwJyBzdHJva2Utd2lkdGg9JzInIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcgc3Ryb2tlLWxpbmVqb2luPSdyb3VuZCcvPjwvc3ZnPgo=");
  top: 1px;
  left: 5px;
}

.ql-snow .ql-tooltip::before {
  content: "Ссылка:" !important;
}

.ql-snow .ql-tooltip a.ql-action::after {
  content: 'Ред.' !important;
}

.ql-snow .ql-tooltip a.ql-remove::before {
 content: 'Удалить' !important;
}

.ql-snow .ql-tooltip.ql-editing a.ql-action::after {
  content: 'Сохранить' !important;
}

.ql-snow .ql-tooltip {
  transform: translateX(50px);
}

.ql-snow .ql-tooltip.ql-editing input[type=text] {
  width: 120px;
}

.editor--has-error .editor__toolbar-row,
.editor--has-error .ql-container {
  border-color: red;
}

.editor--disabled .editor__toolbar-row,
.editor--disabled .ql-container {
  pointer-events: none;
  color: rgba(var(--color-secondary-gray-4), 1);
  border-color: rgba(var(--color-secondary-gray-2), 1);
  background-color: rgba(var(--color-secondary-gray-1), 1);
}

.ql-snow .ql-editor img {
  max-width: 900px;
  max-height: 500px;
}
</style>
