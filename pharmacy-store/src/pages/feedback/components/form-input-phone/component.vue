<template>
  <div :class="b(true)">
    <div :class="b('inner')">
      <label v-if="label" :class="b('label', { required })">{{ label }}</label>
      <FormInput
        :id="id"
        v-model:value="inputValue"
        :show-icon-clear="false"
        :mask="mask"
        :placeholder="placeholder"
        @blur="emit(FormInputEvents.blur)"
        @focus="emit(FormInputEvents.focus)"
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
import { FormInputEvents, FormInputMasks } from '@/shared/ui/form/input/model';
import { FormInput } from '@/shared/ui/form/input';

const props = defineProps({
  mask: {
    type: String as PropType<FormInputMasks | String>,
    default: '',
  },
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
    default: 'custom-input-phone',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  required: {
    type: Boolean,
    default: false,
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

const { b } = useStyle('feedback-form-phone');
</script>

<style lang="scss" scoped>
$block: 'feedback-form-phone';

.#{$block} {
  @include tablet {
    display: flex;
    gap: 15px;
    width: 100%;
  }

  &__inner {
    width: 100%;

    @include tablet {
      max-width: 337px;
    }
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
