<template>
  <div :class="b()">
    <div :class="b('row')">
      <formLabel
        v-if="label"
        :label="label"
        :tooltip-text="tooltipText"
        :size="FormLabelSize.medium"
      />

      <formButton
        icon="download"
        :view="FormButtonViews.secondary"
        :disabled="isLoadingFiles || disabled"
        @click="isUploadTypeOpen = true"
      >
        {{ $t('page.catalog-products-add.muitimedia.chooseFile') }}
      </formButton>
    </div>

    <uiCollapse
      :label="uploadedImagesLabel"
      :view="UiCollapseView.secondary"
      force-show
    >
      <formSortable
        :value="items"
        @update:value="onChangeSort"
      >
        <template #body="{ row }">
          <div :class="b('info')">
            <div :class="b('preview')">
              <div v-if="items[row.currentIndex].type === 'image'" :class="b('image-cnt')">
                <img
                  :src="items[row.currentIndex].preview"
                  :class="b('preview-item')"
                  alt="previewImage"
                >
              </div>

              <div
                v-if="items[row.currentIndex].type === 'video'"
                :class="b('preview-video-wrapper')"
              >
                <!-- eslint-disable-next-line vuejs-accessibility/media-has-caption -->
                <video
                  :class="b('preview-video')"
                  :src="items[row.currentIndex].preview"
                  autoplay
                  playsinline
                  muted
                  loop
                >
                  <source :src="items[row.currentIndex].preview" type="video/mp4">
                </video>
              </div>

              <div
                v-if="items[row.currentIndex].type === 'file'"
                :class="b('file')"
              >
                <uiIcon
                  name="document"
                  :size="24"
                  type="solid"
                />
              </div>

              <div
                v-if="['error', 'error-upload'].includes(items[row.currentIndex].type)"
                :class="b('error-type')"
              >
                <uiIcon
                  name="exclamation"
                  :size="24"
                />
              </div>

              <div
                v-if="items[row.currentIndex].type !== 'file' && !disabled"
                :class="b('edit')"
                @click="onClickEdit(row.currentIndex)"
              >
                <uiIcon name="pencil" :size="20" />
              </div>
            </div>

            <div :class="b('name')">{{ items[row.currentIndex].name }}</div>
          </div>
          <div :class="b('actions')">
            <uiLoader
              v-if="items[row.currentIndex].isLoading"
              :type="UiLoaderTypes.linear"
              :class="b('loader')"
            />

            <template
              v-if="!['error', 'error-upload'].includes(items[row.currentIndex].type) && !items[row.currentIndex].isLoading"
            >
              <slot
                :index="row.currentIndex"
                :row="row"
              />

              <div
                v-if="!disabled"
                :class="b('delete')"
                @click="onClickDelete(row.currentIndex)"
              >
                <uiIcon name="delete" />
              </div>
            </template>

            <div
              v-if="['error', 'error-upload'].includes(items[row.currentIndex].type)"
              :class="b('error-file')"
            >
              <div
                :class="b('error-choose-file', { disabled: isLoadingFiles })"
                @click="onClickEdit(row.currentIndex)"
              >
                <uiIcon name="download" />

                <div :class="b('error-choose-file-text')">
                  {{ $t('ui.file-list.chooseFile') }}
                </div>
              </div>

              <div :class="b('error-choose-notification')">
                <uiIcon name="exclamation-circle" :size="16" />

                <div :class="b('error-choose-notification-text')">
                  {{ items[row.currentIndex].type === 'error-upload' ? 'Произошла ошибка во время загрузки файла' : $t('ui.file-list.notSupportedFile') }}
                </div>
              </div>
            </div>

            <div v-if="['error', 'error-upload'].includes(items[row.currentIndex].type)">
              <div
                :class="b('delete')"
                @click="onClickDelete(row.currentIndex)"
              >
                <uiIcon name="delete" />
              </div>
            </div>
          </div>
        </template>
      </formSortable>
    </uiCollapse>

    <input
      type="file"
      :class="b('hidden')"
      :accept="accept"
      multiple
      ref="uploadInput"
      @change="onChangeFile"
    >

    <!-- Для одиночного редактирования -->
    <input
      type="file"
      :class="b('hidden')"
      :accept="accept"
      ref="uploadEditInput"
      @change="onChangeFile"
    >
  </div>

  <formUploadType
    v-if="isUploadTypeOpen"
    v-model:visible="isUploadTypeOpen"
    :accept="accept"
    :groups="groups"
    :is-media="isImageOrVideoFile"
    @choose-from-pc="selectFiles"
    @choose-from-library="chooseFromLibrary"
    @update:visible="onUpdateVisibleDialog"
  />
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import cloneDeep from 'lodash/cloneDeep';
import { useStyle } from '@/utils/style.ts';
import { formSortable } from '@/components/form/sortable';
import { uiIcon } from '@/components/ui/icon';
import { FileListItem, FileListPreviewItem, FormFileListEvents } from './model';
import { uiLoader } from '@/components/ui/loader';
import { UiLoaderTypes } from '@/components/ui/loader/model';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { formLabel } from '@/components/form/label';
import { formButton } from '@/components/form/button';
import { UiCollapseView } from '@/components/ui/collapse/model.ts';
import { uiCollapse } from '@/components/ui/collapse';
import { declOfNum, getFileExtension, isFile } from '@/helpers';
import { Additional, AdditionalTypeEnum, FileDto } from '@/api/generated/product';
import { useMultimedia } from '@/composables/multimedia';
import { FormLabelSize } from '@/components/form/label/model.ts';
import { formUploadType } from '@/components/form/upload-type';
import { FormUploadTypeGroupsItem } from '@/components/form/upload-type/model';
import { ChooseFromLibraryParams } from '@/components/form/upload-file/model.ts';

const emit = defineEmits(Object.values(FormFileListEvents));

const props = defineProps({
  /**
   * v-model:value
   */
  value: {
    type: Array as PropType<Array<FileListItem>>,
    default: () => [],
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
   * Доступные форматы
   */
  accept: {
    type: String,
    default: '*/*',
  },
  /**
   * Если мультимедиа файл это изображение - тогда мы будет отображать превью
   */
  isImageOrVideoFile: {
    type: Boolean,
    default: false,
  },
  /**
   * Доступные типы файла
   */
  validExtensions: {
    type: Array as PropType<Array<string>>,
    default: () => [],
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
    required: true,
  },
});

const { b } = useStyle('form-file-list');

const multimedia = useMultimedia();

const uploadInput = ref<HTMLInputElement | null>(null);
const uploadEditInput = ref<HTMLInputElement | null>(null);
const editFileIndex = ref(-1);
const isUploadTypeOpen = ref(false);

const items = computed<Array<FileListPreviewItem>>(() => {
  return props.value.map((item, index) => {
    const name = formatName(item);
    const type = getFileType(item);
    const preview = getPreview(item);
    const isLoading = isFile(item) && type !== 'error';
    const hideSort = ['error', 'error-upload'].includes(type) || isLoading;

    return {
      name,
      index,
      type,
      preview,
      isLoading,
      params: {
        hideSort,
        gridTemplate: hideSort ? '1fr 1fr' : '1fr auto 44px',
      },
    };
  });
});

const isLoadingFiles = computed(() => {
  return Boolean(items.value.find((item) => item.isLoading));
});

const uploadedImagesLabel = computed(() => {
  const count = props.value.length;
  const prefix = declOfNum(count, ['Загружен', 'Загружено', 'Загружено']);
  const files = declOfNum(count, ['файл', 'файла', 'файлов']);
  return `${prefix} ${count} ${files}`;
});

const selectFiles = () => {
  uploadInput.value?.click();

  isUploadTypeOpen.value = false;
};

function onUpdateVisibleDialog(value: boolean) {
  if (!value) {
    isUploadTypeOpen.value = false;
  }
}

function formatName(item: FileListItem) {
  let name = '';

  if (item.name) {
    name = item.name;
  } else if ((item as FileDto).links && typeof (item as FileDto).links === 'object' && (item as FileDto).name) {
    name = (item as FileDto).name as string;
  }

  return name.replace(/\.[^/.]+$/, '');
}

function getFileType(file: FileListItem) {
  if (isFile(file)) {
    let isValid = true;

    if (props.validExtensions.length) {
      isValid = props.validExtensions.includes(getFileExtension(file as File));
    }

    if (!isValid) {
      return 'error';
    }

    if ((file as File).type.includes('image')) {
      return 'image';
    }

    if ((file as File).type.includes('video')) {
      return 'video';
    }

    return 'file';
  }

  // если мы пометили файл как ошибка
  if (typeof file === 'object' && (file as any).isServerError) {
    return 'error-upload';
  }

  // определим тип у загруженного файла
  if ((file as Additional).links && typeof (file as Additional).links === 'object' && (file as Additional).type) {
    switch ((file as Additional).type) {
      case AdditionalTypeEnum.Image:
        return 'image';
      case AdditionalTypeEnum.Thumbnail:
        return 'image';
      case AdditionalTypeEnum.Video:
        return 'video';
      default:
        return 'file';
    }
  // типа нету в файле - поэтому смотрим на пропс и рисуем картинку превью
  } else if (props.isImageOrVideoFile) {
    return 'image';
  }

  return 'file';
}

function getPreview(item: FileListItem) {
  if (props.isImageOrVideoFile) {
    // нарисуем превью изображения - если это File
    if (isFile(item)) {
      return URL.createObjectURL(item as File);
    }

    // нарисуем превью изображения - если это FileDto
    // @todo тут надо с видео еще подумать
    if (item && typeof item === 'object' && !Array.isArray(item) && (item as FileDto).links && Object.keys((item as FileDto).links as object).length) {
      const id = Object.values((item as FileDto).links as object)[0];
      return multimedia.getSrc(id);
    }
  }

  return undefined;
}

function onClickDelete(index: number) {
  const items = cloneDeep(props.value);

  items.splice(index, 1);

  emit(FormFileListEvents.updateValue, items);
}

function onClickEdit(index: number) {
  editFileIndex.value = index;
  uploadEditInput.value?.click();
}

function onChangeFile(e: Event) {
  const files = (e.target as HTMLInputElement).files as FileList;
  const filesArray = [...files];

  let items = cloneDeep(props.value);
  if (editFileIndex.value >= 0) {
    items.splice(editFileIndex.value, 1, ...filesArray);
    editFileIndex.value = -1;
  } else {
    items = [...items, ...filesArray];
  }

  // очистим основной инпут с файлами
  const dt = new DataTransfer();
  if (uploadInput.value) {
    (uploadInput.value as HTMLInputElement).files = dt.files;
  }

  emit(FormFileListEvents.updateValue, items);
  emit(FormFileListEvents.selectFiles);
}

function onChangeSort(items: Array<FileListPreviewItem>) {
  const newData: Array<FileListItem> = [];

  (items || []).forEach((item) => {
    const { index } = item;
    const valueItem = props.value[index];

    if (valueItem) {
      newData.push(isFile(valueItem) ? valueItem : { ...valueItem });
    }
  });

  emit(FormFileListEvents.updateValue, newData);
}

function chooseFromLibrary({ files, group }: ChooseFromLibraryParams) {
  emit(FormFileListEvents.selectFromLibrary, { files, group });
}
</script>

<style scoped lang="scss">
.form-file-list {
  &__row {
    display: flex;
    justify-content: space-between;
  }

  &__delete {
    color: color('primary-blue');
    cursor: pointer;
    margin-left: 12px;
  }

  &__info, &__actions {
    display: flex;
    align-items: center;
  }

  &__actions {
    justify-self: end;
    width: 100%;
    display: flex;
    justify-content: flex-end;
  }

  &__preview {
    margin-right: 16px;
    position: relative;

    &:hover {
      & .form-file-list__edit {
        display: block;
      }
    }
  }

  &__file {
    color: color('black');
  }

  &__image-cnt {
    width: 64px;
    height: 64px;
    border-radius: 10px;
    overflow: hidden;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  &__preview-item {
    display: block;
    max-width: 100%;
    max-height: 64px;
    overflow: hidden;
  }

  &__preview-video {
    display: block;
    width: 64px;
    height: 64px;
    border-radius: 10px;
  }

  &__preview-video-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;

    &::after {
      content: '';
      position: absolute;
      z-index: 1;
      width: 18px;
      height: 12px;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='12' viewBox='0 0 18 12' fill='none'%3E%3Cpath d='M8.22743 6.44721C8.158 6.58607 8.0572 6.70685 7.933 6.8L2.6 10.8C2.45143 10.9114 2.27477 10.9793 2.08981 10.996C1.90484 11.0126 1.71889 10.9775 1.55279 10.8944C1.38668 10.8114 1.24698 10.6837 1.14935 10.5257C1.05171 10.3678 1 10.1857 1 10V2C1 1.81429 1.05171 1.63225 1.14935 1.47427C1.24698 1.31629 1.38668 1.18863 1.55279 1.10557C1.71889 1.02252 1.90484 0.987363 2.08981 1.00404C2.27477 1.02072 2.45143 1.08857 2.6 1.2L7.933 5.2C8.0572 5.29315 8.158 5.41393 8.22743 5.55279C8.29685 5.69164 8.333 5.84476 8.333 6C8.333 6.15525 8.29685 6.30836 8.22743 6.44721Z' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M16.2274 6.44721C16.158 6.58607 16.0572 6.70685 15.933 6.8L10.6 10.8C10.4514 10.9114 10.2748 10.9793 10.0898 10.996C9.90484 11.0126 9.71889 10.9775 9.55279 10.8944C9.38668 10.8114 9.24698 10.6837 9.14935 10.5257C9.05171 10.3678 9 10.1857 9 10V2C9 1.81429 9.05171 1.63225 9.14935 1.47427C9.24698 1.31629 9.38668 1.18863 9.55279 1.10557C9.71889 1.02252 9.90484 0.987363 10.0898 1.00404C10.2748 1.02072 10.4514 1.08857 10.6 1.2L15.933 5.2C16.0572 5.29315 16.158 5.41393 16.2274 5.55279C16.2969 5.69164 16.333 5.84476 16.333 6C16.333 6.15525 16.2969 6.30836 16.2274 6.44721Z' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
    }

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 64px;
      height: 64px;
      border-radius: 10px;
      background-color: color('black', 0.15);
    }
  }

  &__name {
    @include font16;

    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    word-break: break-all;
  }

  &__edit {
    position: absolute;
    display: inline-block;
    box-shadow: 0px 8px 20px 0px rgba(0, 0, 0, 0.12);
    border-radius: 30px;
    background: color('white');
    color: color('primary-blue');
    padding: 4px;
    right: -4px;
    top: -4px;
    display: none;
    cursor: pointer;
  }

  &__hidden {
    width: 0;
    height: 0;
    opacity: 0;
    position: absolute;
    top: 0;
  }

  &__error-type {
    width: 64px;
    height: 64px;
    border-radius: 10px;
    background-color: color('tertiary-red');
    display: flex;
    justify-content: center;
    align-items: center;
    color: color('secondary-red');
  }

  &__error-file {
    display: flex;
    justify-content: center;
    flex-wrap: wrap
  }

  &__error-choose-file {
    color: color('primary-blue');
    display: flex;
    align-items: center;
    margin-bottom: 8px;
    cursor: pointer;

    &--disabled {
      opacity: 0.5;
      color: color('black');
      pointer-events: none;
    }
  }

  &__error-choose-file-text {
    @include fontSemi16;

    margin-left: 10px;
  }

  &__error-choose-notification {
    display: flex;
    align-items: center;
    color: color('tertiary-hover-destroy');
  }

  &__error-choose-notification-text {
    @include font10;

    margin-left: 10px;
  }

  &__loader {
    max-width: 244px;
    width: 100%;
  }
}
</style>
