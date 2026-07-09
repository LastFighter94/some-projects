<template>
  <div :class="b(true)">
    <label
      v-if="label"
      :class="b('label', { required })"
      :for="id"
      class="label"
    >{{ label }}</label>
    <textarea
      :id="id"
      v-bind="$attrs"
      v-model="textareaValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :class="b('form')"
      @blur="emit(FormTextareaEvents.blur)"
      @focus="emit(FormTextareaEvents.focus)"
    />
    <UiIcon
      v-if="errorText"
      :class="b('icon')"
      is-filled
      :name="IconName.WARNING"
      width="18"
      height="18"
    />
    <UiIcon
      v-if="!errorText && textareaValue"
      :class="b('icon')"
      is-filled
      :name="IconName.CHECK"
      width="24"
      height="24"
    />
    <p v-if="errorText" :class="b('error-text')">{{ errorText }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { FormTextareaEvents } from '@/shared/ui/form/textarea/model';
import { UiIcon, IconName } from '@/shared/ui/icon';

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  rows: {
    type: Number,
    default: 4,
  },
  cols: {
    type: Number,
    default: 50,
  },
  label: {
    type: String,
    default: '',
  },
  id: {
    type: String,
    default: 'custom-textarea',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  readonly: {
    type: Boolean,
    default: false,
  },
  required: {
    type: Boolean,
    default: false,
  },
  errorText: {
    type: String as PropType<string | Ref<string>>,
    default: '',
  },
});
const emit = defineEmits(Object.values(FormTextareaEvents));

const textareaValue = computed({
  get() {
    return props.modelValue;
  },
  set(newValue) {
    emit(FormTextareaEvents.updateValue, newValue);
  },
});

const { b } = useStyle('textarea');
</script>

<style lang="scss" scoped>
$block: 'textarea';

.#{$block} {
  position: relative;

  &__form {
    width: 100%;
    resize: none;
    padding: 10px 25px 10px 5px;
    outline: none;
    min-height: 150px;
    border: 1px solid #ddd;
    margin-top: 5px;
  }

  &__icon {
    position: absolute;
    bottom: 40%;
    right: 10px;
  }

  &__label {
    @include fontCapture;
    color: color(mine-shaft);

    @include tablet {
      @include fontRegular;
    }
  }

  &__label--required {
    &:after {
      content: '*';
      margin-left: 4px;
      color: color(lava);
    }
  }

  &__error-text {
    @include fontCapture;
    color: color(lava);

    @include tablet {
      @include fontRegular;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
