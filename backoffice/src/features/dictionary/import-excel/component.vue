<template>
  <modalDialog
    max-width="540px"
    :title="$t('feature.import-excel.import')"
    :loader-status="loaderStatus"
    v-model:visible="visibleDialog"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('form')">
      <formUploadFile
        v-model:value="file"
        accept=".xls,.xlsx"
      />
    </div>
    <template #footer>
      <div :class="b('footer')">
        <formButton
          :view="FormButtonViews.tertiary"
          :color="FormButtonColors.black"
          @click="visibleDialog = false"
        >
          {{ $t('modal.confirm.cancel') }}
        </formButton>
        <formButton
          icon="upload"
          :disabled="!file.name"
          @click="loadFileCLicked">
          {{ $t('modal.confirm.load') }}
        </formButton>
      </div>
    </template>
  </modalDialog>
</template>

<script setup lang="ts">
import { PropType, ref, watch } from 'vue';
import type { AxiosPromise } from 'axios';
import { modalDialog } from '@/components/modal/dialog';
import { FeatureImportExcelEvents } from '@/features/dictionary/import-excel/model.ts';
import { formUploadFile } from '@/components/form/upload-file';
import { FormButtonColors, FormButtonViews } from '@/components/form/button/model.ts';
import { useStyle } from '@/utils/style.ts';
import { formButton } from '@/components/form/button';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { FileType } from '@/components/form/upload-file/model.ts';

const emit = defineEmits(Object.values(FeatureImportExcelEvents));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
  /**
   * Функция для загрузки файла
   */
  loadFile: {
    type: Function as PropType<(file: File) => AxiosPromise<File>>,
    default: () => {},
  },
});

const { b } = useStyle('feature-import-excel');
const visibleDialog = ref(props.visible);
const file = ref<FileType>({});
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);

watch(() => props.visible, (visible: boolean) => {
  visibleDialog.value = visible;
});

function emitVisibleDialog(value: boolean) {
  emit(FeatureImportExcelEvents.updateVisible, value);
}

async function loadFileCLicked() {
  loaderStatus.value = BlockLoaderStatuses.loading;
  try {
    await props.loadFile(file.value as File);
    loaderStatus.value = BlockLoaderStatuses.success;
    emit(FeatureImportExcelEvents.imported);
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
    loaderStatus.value = BlockLoaderStatuses.default;
  }
}
</script>

<style scoped lang="scss">
.feature-import-excel {
  &__footer {
    display: flex;
    justify-content: flex-end;
    grid-column-gap: 16px;
  }

  &__form {
    margin-top: 8px;
  }
}
</style>
