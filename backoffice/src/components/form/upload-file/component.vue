<template>
  <div :class="b()">
    <div :class="b('inner', { view })">
      <div :class="b('label-wrp')">
        <formLabel
          v-if="label"
          :label="label"
          :class="b('label')"
          :tooltip-text="tooltipText"
          :size="labelSize"
          :is-required="isRequired"
        />

        <div v-if="canClear && fileList.length" :class="b('clear-btn')" @click="deleteImageFile">
          Удалить
        </div>
      </div>

      <div
        v-if="!fileList.length"
        :class="b('upload-block', {
          'is-over': isOver, view, 'is-error': Boolean(currentErrorMessage), disabled,
        })"
        :data-selenium-id="dataSeleniumId"
        @dragenter="onDragEnter"
        @dragleave="onDragLeave"
        @dragover="onDragOver"
        @drop="onDrop"
        @click="groups.length ? isUploadTypeOpen = true : selectFile()"
      >
        <blockCoverLoader v-if="isLoading" :visible="isLoading" :size="view === FormUploadFileViews.primary ? 50 : 30" />

        <div :class="b('hint')">
          <uiIcon
            :class="b('icon')"
            :name="view === FormUploadFileViews.primary ? 'download' : 'plus'"
            :size="view === FormUploadFileViews.primary ? 20 : 24"
          />
          <span v-if="view === FormUploadFileViews.primary">
            {{ $t('ui.upload-file.selectFile') }}&nbsp;
          </span>
          <span
            v-if="view === FormUploadFileViews.primary"
            :class="b('select-file')"
          >
            {{ $t('ui.upload-file.chooseOnPc') }}
          </span>
        </div>
      </div>
      <div v-else :class="b('result-block')">
        <blockCoverLoader v-if="isLoading" :visible="isLoading" :size="view === FormUploadFileViews.primary ? 50 : 30" />

        <!-- Если 1 файл и это картинка - покажем ее -->
        <div
          v-if="fileList.length === 1 && imagePreview"
          :class="b('preview-container', { view })"
        >
          <div
            v-if="!disabled"
            :class="b('action-buttons-container')"
          >
            <div
              :class="b('action-button', { edit: true })"
              @click="groups.length ? isUploadTypeOpen = true : selectFile()"
            >
              <uiIcon name="pencil" :size="20" />
            </div>
            <div v-if="view === FormUploadFileViews.primary" :class="b('action-button')" @click="deleteImageFile">
              <uiIcon name="delete" :size="20" />
            </div>
          </div>

          <img
            :src="imagePreview"
            :class="b('preview-image', { view })"
            alt="preview"
          />
        </div>
        <!-- Если много - покажем списком -->
        <div
          v-else
          v-for="(file, index) in fileList"
          :key="file.name"
          :class="b('file-row')"
        >
          <uiIcon name="document" />
          <div>
            {{ file.name }}
          </div>
          <uiIcon
            v-if="!disabled"
            :class="b('delete-icon')"
            :size="20"
            name="delete"
            @click="deleteFile(index)"
          />
        </div>
      </div>
    </div>

    <input
      :class="b('input-file')"
      type="file"
      ref="inputFile"
      :accept="accept"
      :multiple="multiple"
      @change="onSelectedFiles"
    />

    <div v-if="rulesHint" :class="b('rules-hint')">Ограничения: {{ rulesHint }}</div>

    <formError v-if="currentErrorMessage" :text="currentErrorMessage" />
  </div>

  <formUploadType
    v-if="isUploadTypeOpen"
    v-model:visible="isUploadTypeOpen"
    :accept="accept"
    :groups="groups"
    :is-media="isImage"
    @choose-from-pc="selectFile"
    @choose-from-library="chooseFromLibrary"
  />
</template>

<script setup lang="ts">
import { PropType, watch, ref, computed } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import {
  ChooseFromLibraryParams,
  FileType,
  FileTypeWithName,
  FormUploadFileEvents,
  FormUploadFileViews,
} from '@/components/form/upload-file/model.ts';
import { formLabel } from '@/components/form/label';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { useMultimedia } from '@/composables/multimedia';
import { FormLabelSize } from '@/components/form/label/model.ts';
import { RuleItem } from '@/utils/validations';
import { formError } from '@/components/form/error';
import { FormUploadTypeGroupsItem } from '@/components/form/upload-type/model';
import { formUploadType } from '@/components/form/upload-type';

const emit = defineEmits(Object.values(FormUploadFileEvents));

const props = defineProps({
  /**
   * v-model:value
   */
  value: {
    type: [Array, Object] as PropType<FileType | Array<FileType>>,
    default: () => [],
  },
  /**
   * Доступные форматы
   */
  accept: {
    type: String,
    default: '*/*',
  },
  /**
   * Выбор нескольких файлов
   */
  multiple: {
    type: Boolean,
    default: false,
  },
  /**
   * Лейбл
   */
  label: {
    type: String,
    default: '',
  },
  /**
   * Размер Лейбла
   */
  labelSize: {
    type: String as PropType<FormLabelSize>,
    validator: (val: FormLabelSize) => Object.values(FormLabelSize).includes(val),
    default: FormLabelSize.small,
  },
  /**
   * Текст подсказки
   */
  tooltipText: {
    type: String,
    default: '',
  },
  /**
   * Загрузка
   */
  isLoading: {
    type: Boolean,
    default: false,
  },
  /**
   * Варианты отображения
   */
  view: {
    type: String as PropType<FormUploadFileViews>,
    validator: (val: FormUploadFileViews) => Object.values(FormUploadFileViews).includes(val),
    default: FormUploadFileViews.primary,
  },
  /**
   * Если мультимедиа файл это изображение - тогда мы будет отображать превью
   */
  isImageFile: {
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
  /**
   * Сообщение об ошибке
   */
  errorMessage: {
    type: String,
    default: '',
  },

  validateWidth: {
    type: Number,
    default: null,
  },

  validateHeight: {
    type: Number,
    default: null,
  },

  disabled: {
    type: Boolean,
    default: false,
  },
  /**
   * группы файла
   */
  groups: {
    type: Array as PropType<Array<FormUploadTypeGroupsItem>>,
    default: () => [],
  },
  /**
   * Атрибут для e2e тестов
   */
  dataSeleniumId: {
    type: String,
    default: '',
    required: false,
  },
  /**
   * Возможность очистить
   */
  canClear: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('form-upload-file');

const multimedia = useMultimedia();

const inputFile = ref<HTMLInputElement | null>(null);

const isOver = ref(false);

const fileList = ref<Array<FileType>>(formFileList());

const imagePreview = ref(formPreview());
const isUploadTypeOpen = ref(false);
const innerErrorMessage = ref('');

watch(() => props.value, () => {
  fileList.value = formFileList();
  imagePreview.value = formPreview();
});

const isRequired = computed((): boolean => {
  if (!Array.isArray(props.rules)) {
    return false;
  }

  return props.rules.includes('required');
});

const rulesHint = computed(() => {
  let hint = '';

  if (props.validateWidth) {
    hint += `ширина: ${props.validateWidth}px `;
  }

  if (props.validateHeight) {
    hint += ` высота: ${props.validateHeight}px `;
  }

  return hint.trim();
});

const currentErrorMessage = computed(() => {
  return innerErrorMessage.value || props.errorMessage;
});

function formPreview() {
  let preview = '';

  if (props.isImageFile) {
    // нарисуем превью изображения - если это FileTypeWithName
    if (props.value && typeof props.value === 'object' && !Array.isArray(props.value) && (props.value as FileTypeWithName).links && Object.keys((props.value as FileTypeWithName).links as object).length) {
      const id = Object.values((props.value as FileTypeWithName).links as object)[0];
      preview = multimedia.getSrc(id);
    }

    // нарисуем превью изображения если это MultimediaFormatted
    if (!preview && props.value && typeof props.value === 'object' && !Array.isArray(props.value) && !props.value.name) {
      const id = Object.values(props.value)[0];
      preview = multimedia.getSrc(id);
    }
  }

  return preview;
}

function formFileList() {
  let res: Array<FileType> = [];

  if (Array.isArray(props.value)) {
    res = [...props.value];
  } else if (props.value && typeof props.value === 'object' && Object.values(props.value).length) {
    res = [{ ...props.value }];
  }

  return res;
}

function selectFile() {
  if (inputFile.value) {
    (inputFile.value as HTMLInputElement).click();
  }

  isUploadTypeOpen.value = false;
}

function onSelectedFiles(e: Event) {
  handleFiles((e.target as HTMLInputElement).files as FileList);
}

function onDragEnter(e: DragEvent) {
  e.preventDefault();
  e.stopPropagation();
  highlightBlock();
}

function onDragOver(e: DragEvent) {
  e.preventDefault();
  e.stopPropagation();
  highlightBlock();
}

function onDragLeave(e: DragEvent) {
  e.preventDefault();
  e.stopPropagation();
  unhighlightBlock();
}

function onDrop(e: DragEvent) {
  e.preventDefault();
  e.stopPropagation();
  unhighlightBlock();

  handleFiles((e.dataTransfer as DataTransfer).files);
}

function highlightBlock() {
  isOver.value = true;
}

function unhighlightBlock() {
  isOver.value = false;
}

function validateImage(image: HTMLImageElement): Promise<boolean> {
  return new Promise((res) => {
    // eslint-disable-next-line func-names
    image.addEventListener('load', function () {
      if (props.validateHeight && this.height < props.validateHeight) {
        innerErrorMessage.value = 'Неверная высота картинки';

        res(false);
      }

      if (props.validateWidth && this.width < props.validateWidth) {
        innerErrorMessage.value = 'Неверная высота картинки';

        res(false);
      }

      res(true);
    });
  });
}

async function handleFiles(files: FileList) {
  innerErrorMessage.value = '';

  const emitFiles = () => {
    // очистим основной инпут с файлами
    const dt = new DataTransfer();
    if (inputFile.value) {
      (inputFile.value as HTMLInputElement).files = dt.files;
    }

    fileList.value = ([...files]);

    emitUpdateValue();
    emitSelectFiles();
  };

  // получим превью изображения
  if (files.length === 1 && isImage(files[0])) {
    const reader = new FileReader();
    // eslint-disable-next-line consistent-return
    reader.onload = async (e: ProgressEvent<FileReader>) => {
      let isValid = true;

      if (props.validateHeight || props.validateWidth) {
        const image = new Image();
        image.src = e.target?.result as string;

        isValid = await validateImage(image);
      }

      if (isValid && e.target?.result) {
        imagePreview.value = e.target?.result as string;

        emitFiles();
      }
    };

    reader.readAsDataURL(files[0]);
  } else {
    emitFiles();
  }
}

function deleteFile(index: number) {
  fileList.value.splice(index, 1);
  emitUpdateValue();
}

function emitUpdateValue() {
  let val = fileList.value;

  if (!props.multiple) {
    // @ts-ignore
    // eslint-disable-next-line prefer-destructuring
    val = fileList.value[0];
  }

  emit(FormUploadFileEvents.updateValue, val);
}

function emitSelectFiles() {
  emit(FormUploadFileEvents.selectFiles, fileList.value);
}

function isImage(file: File) {
  return file.type.includes('image');
}

function deleteImageFile() {
  fileList.value = [];
  imagePreview.value = '';
  emitUpdateValue();
}

function chooseFromLibrary({ files, group }: ChooseFromLibraryParams) {
  emit(FormUploadFileEvents.selectFromLibrary, { files, group });
}
</script>

<style scoped lang="scss">
$block: 'form-upload-file';

.#{$block} {
  display: block;
  position: relative;

  &__result-block {
    position: relative;
  }

  &__clear-btn {
    font-size: 14px;
    display: inline-block;
    color: color(primary-blue);

    @include hover {
      color: color(tertiary-hover);
    }
  }

  &__upload-block {
    position: relative;
    border: 2px dashed color(secondary-gray-2);
    background-color: color('white');
    border-radius: 8px;
    padding: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: border-color 0.25s, background-color 0.25s;

    &--is-error {
      border-color: color(secondary-red);
      background-color: color(secondary-red, 0.07);
    }

    &--is-over {
      border-color: color(tertiary-hover);
      background-color: color(disabled);
    }

    &--disabled {
      pointer-events: none;
    }
  }

  &__icon {
    color: color(secondary-gray-3);
    margin: 0 auto;
    margin-bottom: 8px;
  }

  &__hint {
    @include fontSemi16;

    color: color(secondary-gray-4);
    max-width: 245px;
    text-align: center;
  }

  &__select-file {
    color: color(primary-blue);
    cursor: pointer;

    @include hover {
      text-decoration: underline;
    }
  }

  &__input-file {
    width: 0;
    height: 0;
    opacity: 0;
    position: absolute;
    top: 0;
  }

  &__file-row {
    display: grid;
    grid-template-columns: 24px 1fr 20px;
    grid-column-gap: 8px;

    & + & {
      margin-top: 20px;
    }
  }

  &__delete-icon {
    color: color(primary-black);
    cursor: pointer;
    transition: color 0.25s;

    @include hover {
      color: color(secondary-gray-4);
    }
  }

  &__preview-container {
    border-radius: 12px;
    border: 2px solid color(secondary-gray-1);
    padding: 2px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;

    &--view--primary {
      display: flex;
    }
  }

  &__rules-hint {
    @include font12;

    margin-top: 8px;
    color: color('secondary-gray-4');
  }

  &__preview-image {
    display: block;
    max-width: 100%;
    border-radius: 10px;
    overflow: hidden;
    max-height: 320px;
  }

  &__action-buttons-container {
    display: flex;
    flex-direction: row;
    grid-column-gap: 8px;
    position: absolute;
    top: 8px;
    right: 8px;
  }

  &__action-button {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: color('white');
    border-radius: 8px;
    transition: opacity 0.25s;
    color: color(primary-blue);
    cursor: pointer;

    @include hover {
      opacity: 0.8;
    }
  }

  &__label {
    margin-bottom: 8px;
  }

  &__label-wrp {
    flex-direction: column;
    justify-content: center;
  }

  &__inner {
    &--view--secondary {
      display: flex;
      flex-direction: row;
      grid-column-gap: 8px;

      .#{$block} {
        &__label-wrp {
          display: flex;
          order: 2;
        }

        &__upload-block,
        &__result-block {
          order: 1;
          width: 64px;
          height: 64px;
          box-sizing: border-box;
        }

        &__preview-container {
          border: 1px solid color(secondary-gray-1);
          border-radius: 10px;
          width: 64px;
          height: 64px;
          box-sizing: border-box;
        }

        &__upload-block {
          border: 1px dashed color(secondary-gray-2);
          border-radius: 10px;
          padding: 0;

          @include hover {
            cursor: pointer;
            border-color: color(tertiary-hover);
            background-color: color(disabled);
          }
        }

        &__hint {
          height: 24px;
        }

        &__icon {
          color: color(primary-blue);
        }

        &__preview-image {
          max-width: 100%;
          max-height: 62px;
        }

        &__action-buttons-container {
          top: -6px;
          right: -6px;
        }

        &__action-button {
          border-radius: 100px;
          width: 28px;
          height: 28px;
        }
      }
    }
  }
}
</style>
