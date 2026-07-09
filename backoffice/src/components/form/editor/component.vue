<template>
  <div :class="b()">
    <editor
      v-model:value="localValue"
      ref="editorRef"
      :label="label"
      :tooltip-text="tooltipText"
      :rules="rules"
      :has-error="Boolean(errorMessage)"
      :disabled="disabled"
      :maxlength="maxlength"
      :max-height="maxHeight"
      v-model:active-mode="activeMode"
      :async-upload-image="asyncUploadImage"
      @update:active-mode="onActiveMode"
      @update:value="onUpdate"
    />

    <formError v-if="errorMessage" :text="errorMessage" />

    <modalDialog
      :visible="activeMode === modeValues.zoom"
      :title="label || 'Редактирование'"
      @update:visible="activeMode = modeValues.html"
      max-width="960px"
    >
      <editor
        ref="editorZoomRef"
        v-model:active-mode="activeMode"
        v-model:value="zoomValue"
        :rules="rules"
        max-height="316px"
        :maxlength="maxlength"
        :async-upload-image="asyncUploadImage"
      />

      <template #footer>
        <div :class="b('buttons')">
          <formButton
            :color="FormButtonColors.black"
            :view="FormButtonViews.tertiary"
            :class="b('button-cancel')"
            @click="activeMode = modeValues.html"
          >
            {{ $t('ui.table.cancel') }}
          </formButton>

          <formButton
            @click="onClickSave"
          >
            {{ $t('ui.table.save') }}
          </formButton>
        </div>
      </template>
    </modalDialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch, PropType } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { FormEditorEvents, modeValues } from './model';
import { modalDialog } from '@/components/modal/dialog';
import { formButton } from '@/components/form/button';
import { FormButtonColors, FormButtonViews } from '@/components/form/button/model.ts';
import { editor } from './editor';
import { RuleItem } from '@/utils/validations';
import { formError } from '@/components/form/error';

const emit = defineEmits(Object.values(FormEditorEvents));

const props = defineProps({
  /**
   * Текущее значение - v-model:value
   */
  value: {
    type: [String, Object],
    default: undefined,
  },
  /**
   * Лейбл
   */
  label: {
    type: String,
    default: '',
  },
  /**
   * Текст подсказки
   */
  tooltipText: {
    type: String,
    default: '',
  },
  /**
   * Список правил
   */
  rules: {
    type: Array as PropType<RuleItem>,
    default: () => [],
  },
  /**
   * Сообщение об ошибке
   */
  errorMessage: {
    type: String,
    default: '',
  },

  disabled: {
    type: Boolean,
    default: false,
  },
  /**
   * Максимальная высота
   */
  maxHeight: {
    type: String,
    default: '124px',
  },
  /**
   * Максимальная длина
   */
  maxlength: {
    type: Number,
    default: undefined,
  },

  asyncUploadImage: {
    type: Function as PropType<(file: File) => Promise<string | null>>,
    default: null,
  },
});

const { b } = useStyle('form-editor');

const activeMode = ref(modeValues.html);
const editorRef = ref<InstanceType<typeof editor> | null>(null);
const editorZoomRef = ref<InstanceType<typeof editor> | null>(null);
const localValue = ref();
const zoomValue = ref();

watch(() => props.value, () => {
  initLocalValue();
});

onMounted(() => {
  initLocalValue();
});

function onUpdate() {
  // const data = typeof value === 'object' ? JSON.stringify(value) : value;

  let data = '';
  if (editorRef.value && editorRef.value.editorRef) {
    data = editorRef.value?.editorRef.getHTML();
  }

  emit(FormEditorEvents.updateValue, data);
}

function onClickSave() {
  let data = '';
  // взяли html из zoom
  if (editorZoomRef.value && editorZoomRef.value.editorRef) {
    data = editorZoomRef.value?.editorRef.getHTML();
  }

  // теперь закинем это в инлайн редактор
  if (editorRef.value && editorRef.value.editorRef) {
    editorRef.value.editorRef.setHTML(data);
  }

  localValue.value = zoomValue.value;
  onUpdate();
  activeMode.value = modeValues.html;
}

function onActiveMode(value: modeValues) {
  if (value === modeValues.zoom) {
    zoomValue.value = localValue.value;
  }

  activeMode.value = value;
}

const isInitialized = ref(false);
function initLocalValue() {
  const newValue = props.value as string | object;

  if (!newValue) {
    return;
  }

  if (isInitialized.value) {
    return;
  }

  if (typeof newValue === 'string') {
    let data = {} as any;
    let isJSON = false;

    try {
      data = JSON.parse(newValue);
      isJSON = true;
    } catch (e) { /* empty */ }

    if (isJSON) {
      data.slice = () => {};
    }

    if (editorRef.value && editorRef.value.editorRef) {
      if (isJSON) {
        editorRef.value.editorRef.setContents(data);
      } else {
        editorRef.value.editorRef.setHTML(newValue);
      }
    }

    isInitialized.value = true;
  }
}
</script>

<style scoped lang="scss">
.form-editor {
  &__buttons {
    display: flex;
    justify-content: flex-end;
  }

  &__button-cancel {
    margin-right: 16px;
  }
}
</style>
