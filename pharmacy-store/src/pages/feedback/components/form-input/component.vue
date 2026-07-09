<template>
  <div :class="b(true)">
    <div :class="b('inner')">
      <label
        v-if="label"
        :class="b('label', { required })"
        :for="id"
        class="label"
      >{{ label }}</label>
      <input
        :id="id"
        v-bind="$attrs"
        v-model="inputValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :type="type"
        :class="b('form')"
        @blur="emit(FormInputEvents.blur)"
        @focus="emit(FormInputEvents.focus)"
      />
      <UiIcon
        v-if="errorText"
        :class="b('warning')"
        is-filled
        :name="IconName.WARNING"
        width="18"
        height="18"
      />
      <UiIcon
        v-if="!errorText && inputValue"
        :class="b('success')"
        is-filled
        :name="IconName.CHECK"
        width="24"
        height="24"
      />
      <p v-if="errorText" :class="b('error-text')">{{ errorText }}</p>
    </div>
    <h2 v-if="additionalLabel" :class="[b('label'), b('additional-label')]">
      {{ additionalLabel }}
    </h2>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { FormInputEvents } from '@/shared/ui/form/input/model';
import { UiIcon, IconName } from '@/shared/ui/icon';

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  errorText: {
    type: String as PropType<string | Ref<string>>,
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: '',
  },
  additionalLabel: {
    type: String,
    default: '',
  },
  id: {
    type: String,
    default: 'custom-input',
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
  type: {
    type: String,
    default: 'text',
  },
});
const emit = defineEmits(Object.values(FormInputEvents));

const inputValue = computed({
  get() {
    return props.modelValue;
  },
  set(newValue) {
    emit(FormInputEvents.updateValue, newValue);
  },
});

const { b } = useStyle('feedback-input');
</script>

<style lang="scss" scoped>
$block: 'feedback-input';

.#{$block} {
  @include tablet {
    display: flex;
    gap: 15px;
    width: 100%;
  }

  &__inner {
    width: 100%;
    position: relative;

    @include tablet {
      max-width: 337px;
    }
  }

  &__success {
    position: absolute;
    bottom: 6px;
    right: 4px;
  }

  &__warning {
    position: absolute;
    bottom: 33px;
    right: 6px;
  }

  &__form {
    width: 100%;
    padding: 10px 15px;
    outline: none;
    border: 1px solid #ddd;
    margin-top: 5px;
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

  &__additional-label {
    @include tablet {
      margin-top: 25px;
      line-height: 22px;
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
