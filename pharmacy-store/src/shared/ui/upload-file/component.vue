<template>
  <div :class="b(true)">
    <div :class="b('wrapper')">
      <h2 v-if="label" :class="b('label')">{{ label }}</h2>
      <input
        id="file"
        style="display: none"
        type="file"
        name="file"
        multiple
        @change="handleFileChange"
      />
      <label for="file" :class="b('content')">Выберите файл</label>
      <div v-if="uploadedFile?.name" :class="b('list')">
        {{ uploadedFile?.name }}
        <UiIcon
          :class="b('clear')"
          :name="IconName.CLOSE"
          width="10"
          height="10"
          @click="removeFile"
        />
      </div>
    </div>
    <h2 v-if="additionalLabel" :class="[b('label'), b('additional-label')]">
      {{ additionalLabel }}
    </h2>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { UploadedFile } from '@/shared/ui/upload-file';

defineProps({
  label: {
    type: String,
    default: '',
  },
  additionalLabel: {
    type: String,
    default: '',
  },
});

const uploadedFile = ref<UploadedFile | null>(null);

function handleFileChange(event: Event) {
  const input = event.target as HTMLInputElement;

  if (input.files) {
    [uploadedFile.value] = input.files;
  }
}

function removeFile() {
  uploadedFile.value = null;
}

const { b } = useStyle('upload-file');
</script>

<style lang="scss" scoped>
$block: 'upload-file';

.#{$block} {
  @include tablet {
    display: flex;
    gap: 15px;
  }

  &__wrapper {
    width: 100%;
    max-width: 337px;
  }

  &__label {
    @include fontCapture;
    margin-bottom: 5px;
    color: color(mine-shaft);

    @include tablet {
      @include fontRegular;
    }
  }

  &__additional-label {
    @include tablet {
      margin-top: 25px;
      line-height: 22px;
    }
  }

  &__content {
    display: block;
    border: 1px solid color(grey-light-silver);
    margin-bottom: 5px;
    line-height: 40px;
    text-align: center;
    font-size: 14px;
    font-weight: 700;
    color: color(black-dark);
    cursor: pointer;

    @include tablet {
      line-height: 40px;
      margin-bottom: 10px;
    }
  }
  &__list {
    @include fontCapture;
    height: 28px;
    text-align: center;
    border-radius: 14px;
    background: #e6e6e6;
    padding: 4px;
    position: relative;
    margin-bottom: 5px;
  }

  &__clear {
    position: absolute;
    right: 8px;
    top: 10px;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__clear {
      color: #e84c04;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
