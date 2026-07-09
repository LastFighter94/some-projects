<template>
  <modalDialog
    v-model:visible="visibleDialog"
    max-width="640px"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('title')">Загрузка мультимедиа</div>

    <div :class="b('sub-title')">{{ subTitle }}</div>

    <div
      v-if="groups && groups?.length > 1"
      :class="b('type-title')"
    >
      {{ $t('ui.upload-type.typeTitle') }}

      <uiTooltip
        text="1"
        width=""
        max-width="350px"
      />
    </div>

    <div
      v-if="groups && groups?.length > 1"
      :class="b('types')"
    >
      <formRadio
        v-for="item in groups"
        :key="item.value"
        v-model:value="selectedType"
        :model-value="item.value"
        :label="item.label"
      />
    </div>

    <div :class="b('row')">
      <formButton
        :view="FormButtonViews.secondary"
        @click="isTableVisible = true"
      >
        {{ $t('ui.upload-type.chooseFromLibrary') }}
      </formButton>

      <formButton
        :view="FormButtonViews.secondary"
        @click="emit(FormUploadTypeEvents.chooseFromPc)"
      >
        {{ $t('ui.upload-type.chooseFromPc') }}
      </formButton>
    </div>
  </modalDialog>

  <formUploadTypeTable
    v-if="isTableVisible"
    v-model:visible="isTableVisible"
    :type="selectedType"
    :is-media="isMedia"
    @select="onSelectFromLibrary"
    @update:visible="emitVisibleDialog"
  />
</template>

<script setup lang="ts">
import { ref, computed, onMounted, PropType } from 'vue';
import { modalDialog } from '@/components/modal/dialog';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model';
import { useStyle } from '@/utils/style.ts';
import { uiTooltip } from '@/components/ui/tooltip';
import { formRadio } from '@/components/form/radio';
import { FormUploadTypeEvents, FormUploadTypeGroupsItem } from './model';
import { formUploadTypeTable } from './table';
import { translate } from '@/utils/i18n';
import { ChooseFromLibraryParams } from '@/components/form/upload-file/model.ts';

const emit = defineEmits(Object.values(FormUploadTypeEvents));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
  /**
   * тип загружаемого файла
   */
  accept: {
    type: String,
    default: '*/*',
  },
  /**
   * группы файла
   */
  groups: {
    type: Array as PropType<Array<FormUploadTypeGroupsItem>>,
    default: () => [],
  },
  /**
   * медиа ли это
   */
  isMedia: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('form-upload-type');

const selectedType = ref('');
const isTableVisible = ref(false);
const visibleDialog = ref(props.visible);

const subTitle = computed(() => {
  return props.groups.length > 1 ? translate('ui.upload-type.chooseFileType') : `${translate('ui.upload-type.canUploadFormats')} ${props.accept}`;
});

function emitVisibleDialog(value: boolean) {
  emit(FormUploadTypeEvents.updateVisible, value);
}

function onSelectFromLibrary({ files, group }: ChooseFromLibraryParams) {
  emit(FormUploadTypeEvents.chooseFromLibrary, { files, group });
  emitVisibleDialog(false);
}

onMounted(() => {
  // eslint-disable-next-line prefer-destructuring
  selectedType.value = props.groups?.[0].value ?? '';
});
</script>

<style scoped lang="scss">
.form-upload-type {
  &__title {
    @include fontBold20;
    margin-bottom: 32px;
  }

  &__sub-title {
    margin-bottom: 28px;
  }

  &__type-title {
    display: flex;
    align-items: center;
    margin-bottom: 16px;
  }

  &__types {
    display: flex;
    margin-bottom: 36px;

    & > * {
      margin-right: 40px;

      &:last-child {
        margin-right: 0;
      }
    }
  }

  &__row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 8px;
  }
}
</style>
