<template>
  <div :class="b('columns')">
    <div :class="b('column')">
      <div :class="b('upload-file')">
        <formUploadFile
          v-model:value="form.mainImage"
          :label="$t('page.catalog-products-add.muitimedia.mainImg')"
          tooltip-text="1"
          accept="image/*"
          :groups="imageGroups"
          :is-image-file="true"
          :is-loading="isLoadingMainImage"
          :label-size="FormLabelSize.large"
          :rules="rules.mainImage"
          :error-message="errorMessages['mainImage']"
          :disabled="productStore.isFormDisabled"
          @select-files="onSelectMainImage"
          @select-from-library="onSelectMainImageFromLibrary"
        />
      </div>

      <formFileList
        v-model:value="form.additionalContent"
        :label="$t('page.catalog-products-add.muitimedia.additionalImg')"
        tooltip-text="1"
        accept="image/*,video/mp4"
        :is-image-or-video-file="true"
        :valid-extensions="imagesAndVideoValidExtensions"
        :disabled="productStore.isFormDisabled"
        :groups="mediaGroups"
        @select-files="onSelectAdditionalImages"
        @select-from-library="onSelectAdditionalImagesFromLibrary"
      />

      <div :class="b('separator')" />

      <formLabel
        :label="$t('page.catalog-products-add.muitimedia.linkOnVideo')"
        tooltip-text="1"
        :class="b('label')"
        :size="FormLabelSize.large"
      />

      <multi-add
        :button-text="$t('page.catalog-products-add.muitimedia.addLink')"
        v-model:values="form.videoLinks as Array<VideoLinkDto>"
        :class="b('item')"
        column-count="two"
        without-sort
        :disabled="productStore.isFormDisabled"
        @click-add="onClickAddLink"
      >
        <template #default="{ row }">
          <div>
            <formSelect
              :label="$t('page.catalog-products-add.muitimedia.contentType')"
              v-model:value="(row as VideoLinkDto).source"
              :class="b('label-type-content')"
              :options="videoOptions"
              :searchable="false"
              :disabled="productStore.isFormDisabled"
              :can-clear="false"
            />
            <formInput
              v-model:value="(row as VideoLinkDto).link"
              :disabled="productStore.isFormDisabled"
              :placeholder="$t('page.catalog-products-add.muitimedia.enterLink')"
            />
          </div>
        </template>
      </multi-add>
    </div>

    <div :class="b('column')">
      <formFileList
        v-model:value="form.instructions"
        :label="$t('page.catalog-products-add.muitimedia.instructions')"
        tooltip-text="1"
        :class="b('file-list-instructions')"
        accept="image/*"
        :is-image-or-video-file="true"
        :valid-extensions="imagesValidExtensions"
        :groups="certificateGroups"
        :disabled="productStore.isFormDisabled"
        @select-files="onSelectPdfFiles(true)"
        @select-from-library="onSelectInstructionsFilesFromLibrary"
      />

      <formFileList
        :label="$t('page.catalog-products-add.muitimedia.certificates')"
        tooltip-text="1"
        v-model:value="form.certificates"
        accept="image/*"
        :is-image-or-video-file="true"
        :valid-extensions="imagesValidExtensions"
        :groups="certificateGroups"
        :disabled="productStore.isFormDisabled"
        @select-files="onSelectPdfFiles(false)"
        @select-from-library="onSelectCertificatesFilesFromLibrary"
      />
    </div>
  </div>

  <modalDialog
    :title="modalTitle"
    v-model:visible="isVisibleModal"
    max-width="936px"
  >
    <div v-if="isVisibleModal && modalPdf">
      <iframe :src="modalPdf" title="view pdf" frameborder="0" :class="b('preview-pdf')" />
    </div>

    <template #footer>
      <div :class="b('buttons-wrapper')">
        <formButton
          :view="FormButtonViews.secondary"
          :color="FormButtonColors.black"
          @click="onClickCloseModal"
        >
          {{ $t('page.catalog-products-add.muitimedia.close') }}
        </formButton>
      </div>
    </template>
  </modalDialog>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useStyle } from '@/utils/style.ts';
import { formLabel } from '@/components/form/label';
import { formButton } from '@/components/form/button';
import { formUploadFile } from '@/components/form/upload-file';
import { FormButtonColors, FormButtonViews } from '@/components/form/button/model.ts';
import { formFileList } from '@/components/form/file-list';
import { multiAdd } from '@/pages/catalog/shared/multi-add';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { modalDialog } from '@/components/modal/dialog';
import { useMultimediaStore } from '@/pages/catalog/products/item/store/multimedia.ts';
import { MultimediaGroup } from '@/composables/multimedia/model.ts';
import { useMultimedia } from '@/composables/multimedia';
import { Additional, AdditionalTypeEnum, VideoLinkDto, VideoLinkDtoSourceEnum } from '@/api/generated/product';
import { getFileExtension, isFile } from '@/helpers';
import { FormLabelSize } from '@/components/form/label/model.ts';
import { useProductItemStore } from '@/pages/catalog/products/item/store';
import { FormUploadTypeGroupsItem } from '@/components/form/upload-type/model';
import { translate } from '@/utils/i18n';
import { ChooseFromLibraryParams } from '@/components/form/upload-file/model.ts';

const { b } = useStyle('multimedia');

const multimedia = useMultimedia();
const multimediaStore = useMultimediaStore();
const productStore = useProductItemStore();
const { form, rules, errorMessages } = storeToRefs(multimediaStore);

const imagesValidExtensions = ['jpg', 'jpeg', 'png', 'webp', 'bmp'];
const imagesAndVideoValidExtensions = [...imagesValidExtensions, 'mp4'];

const modalPdf = ref('');
const modalTitle = ref('');

const isVisibleModal = ref(false);

const mediaGroups:FormUploadTypeGroupsItem[] = [
  {
    label: translate('ui.upload-type.image'),
    value: MultimediaGroup.productImage,
  },
  {
    label: translate('ui.upload-type.video'),
    value: MultimediaGroup.productVideo,
  },
];

const imageGroups:FormUploadTypeGroupsItem[] = [
  {
    label: translate('ui.upload-type.image'),
    value: MultimediaGroup.productImage,
  },
];

const certificateGroups:FormUploadTypeGroupsItem[] = [
  {
    label: translate('ui.upload-type.certificate'),
    value: MultimediaGroup.productCertificate,
  },
];

const videoOptions = computed(() => {
  return Object.values(VideoLinkDtoSourceEnum).map((val) => ({
    label: val,
    value: val,
  }));
});

onMounted(() => {
  if (!form.value?.videoLinks?.length) {
    form.value?.videoLinks?.push({
      source: VideoLinkDtoSourceEnum.Rutube,
      link: '',
    });
  }
});

function onClickAddLink() {
  form.value?.videoLinks?.push({
    source: VideoLinkDtoSourceEnum.Rutube,
    link: '',
  });
}

// function onClickViewPdf(item: FileDto) {
//   const id = Object.values((item as FileDto).links as object)[0];
//
//   modalPdf.value = multimedia.getSrc(id);
//   modalTitle.value = `Просмотр: ${item.name}`;
//   isVisibleModal.value = true;
// }

function onClickCloseModal() {
  isVisibleModal.value = false;
}

// загрузка основного изображения
const isLoadingMainImage = ref(false);
async function onSelectMainImage(files: Array<File>) {
  isLoadingMainImage.value = true;
  const res = await multimedia.upload(files[0], MultimediaGroup.productImage);
  isLoadingMainImage.value = false;

  if (res?.formatted && res.name) {
    form.value.mainImage = {
      name: res.name,
      links: res?.formatted,
    };
  }

  multimediaStore.validationTouch('mainImage');
}

function onSelectMainImageFromLibrary({ files }: ChooseFromLibraryParams) {
  const image = files[0];

  if (image) {
    form.value.mainImage = {
      name: image.name,
      links: image?.formatted,
    };
  }

  multimediaStore.validationTouch('mainImage');
}

// загрузка дополнительных изображений
async function onSelectAdditionalImages() {
  const uploadImage = (async (index: number) => {
    const file = (form.value.additionalContent || [])[index];

    // прошлись по всем файлам
    if (!file) {
      return;
    }

    if (file && isFile(file) && imagesAndVideoValidExtensions.includes(getFileExtension(file as File))) {
      try {
        const isVideo = ((file as File).type.includes('video'));
        const res = await multimedia.upload(file as File, isVideo ? MultimediaGroup.productVideo : MultimediaGroup.productImage);

        if (res?.formatted && res.name) {
          (form.value.additionalContent || [])[index] = {
            type: isVideo ? AdditionalTypeEnum.Video : AdditionalTypeEnum.Image,
            name: res.name,
            links: res?.formatted,
          } as Additional;
        }
      } catch (e) {
        // eslint-disable-next-line
        console.error(e);

        (form.value.additionalContent || [])[index] = {
          name: file.name,
          isServerError: true,
          links: {},
        } as Additional;
      }
    }

    uploadImage(index + 1);
  });

  if ((form.value.additionalContent || []).length) {
    uploadImage(0);
  }
}

function onSelectAdditionalImagesFromLibrary({ files, group }: ChooseFromLibraryParams) {
  const fileType = group === MultimediaGroup.productVideo ? AdditionalTypeEnum.Video : AdditionalTypeEnum.Image;

  (files || []).forEach((file) => {
    (form.value.additionalContent || []).push({
      type: fileType,
      name: file.name,
      links: file?.formatted,
    });
  });
}

// загрузка pdf файлов
async function onSelectPdfFiles(isInstructions = false) {
  const storePdfValue = isInstructions ? (form.value.instructions || []) : (form.value.certificates || []);

  const uploadFile = (async (index: number) => {
    const file = (storePdfValue || [])[index];

    // прошлись по всем файлам
    if (!file) {
      return;
    }

    if (file && isFile(file) && imagesValidExtensions.includes(getFileExtension(file as File))) {
      try {
        const res = await multimedia.upload(file as File, MultimediaGroup.productCertificate);

        if (res?.formatted && res.name) {
          (storePdfValue || [])[index] = {
            name: res.name,
            links: res?.formatted,
          } as Additional;
        }
      } catch (e) {
        // eslint-disable-next-line
        console.error(e);

        (storePdfValue || [])[index] = {
          name: file.name,
          isServerError: true,
          links: {},
        } as Additional;
      }
    }

    uploadFile(index + 1);
  });

  if (storePdfValue.length) {
    uploadFile(0);
  }
}

function onSelectInstructionsFilesFromLibrary({ files }: ChooseFromLibraryParams) {
  (files || []).forEach((file) => {
    (form.value.instructions || []).push({
      name: file.name,
      links: file?.formatted,
    });
  });
}

function onSelectCertificatesFilesFromLibrary({ files }: ChooseFromLibraryParams) {
  (files || []).forEach((file) => {
    (form.value.certificates || []).push({
      name: file.name,
      links: file?.formatted,
    });
  });
}
</script>

<style scoped lang="scss">
.multimedia {
  &__columns {
    display: grid;
    gap: 16px;
    grid-template-columns: 1fr 1fr;
  }

  &__column {
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.07);
    background-color: color('white');
  }

  &__label {
    margin-bottom: 24px;
  }

  &__label-type-content {
    margin-bottom: 12px;
  }

  &__upload-file {
    margin-bottom: 24px;
  }

  &__hidden {
    width: 0;
    height: 0;
    opacity: 0;
    position: absolute;
    top: 0;
  }

  &__row {
    display: flex;
    justify-content: space-between;

    &--with-offset {
      margin-bottom: 24px;
    }
  }

  &__separator {
    height: 1px;
    width: 100%;
    background-color: color('secondary-gray-2');
    margin: 24px 0;
  }

  &__file-list-instructions {
    margin-bottom: 48px;
  }

  &__use-select {
    width: 188px;
  }

  &__view-icon {
    color: color('primary-blue');
    cursor: pointer;
  }

  &__buttons-wrapper {
    display: flex;
    justify-content: flex-end;
  }

  &__preview-pdf {
    display: block;
    width: 100%;
    height: 70vh;
  }
}
</style>
